import { Command } from "commander"
import chalk from "chalk"
import ora from "ora"
import prompts from "prompts"
import fs from "fs-extra"
import path from "path"
import { DEFAULT_REGISTRY_URL, LEGACY_REGISTRY_URL, REGISTRY_URL, THEME_ITEMS, fetchRegistry, fetchComponent, getFileDirectory, getTargetDirectory, type RegistryFile, type RegistryItem } from "../registry.js"
import { andList, describeAdded, ownItemName, registryItemName, resolveWithDependencies, rewriteComponentImports } from "../resolve.js"
import { aliasToPath, checkDestination, effectiveComponentsAlias, installFile, resolveInsideProject } from "../paths.js"
import { isInteractive } from "../tty.js"
import { nonInteractiveAddMessage, nonInteractiveAddNamesMessage } from "../init-options.js"
import { detectPackageManager } from "../pm.js"
import { applyThemeItems, detectProjectStyle, themeItemsCommand } from "../theme.js"
import { installComponentPackages, writeCnHelper } from "./init.js"
import { aliasRootOrExit, repairIfNeededOrExit, safeOrExit } from "./shared.js"
import { isFaslaFile } from "../marker.js"
import { isProName, proNotice } from "../pro.js"
import { FREE_NAMESPACE, PRO_NAMESPACE, RegistryConfigError, fetchFromSource, fileTargetPath, namespacedDependency, parseRef, resolveSource, type RegistrySource } from "../registries.js"

/**
 * `add`: copies registry components, and what they import, into the project,
 * and installs the packages they import with the project's package manager.
 */
export function addCommand() {
  return new Command()
    .name("add")
    .description("Add components to your project")
    .argument("[components...]", "Components to add")
    .option("-y, --yes", "Skip confirmation")
    .option("-o, --overwrite", "Overwrite existing files")
    .option("-a, --all", "Add all available components")
    // The shadcn CLI's add has no flag for this; init's is --no-install.
    .option("--no-install", "Don't install the packages the components import; print the command instead")
    .option("-c, --cwd <path>", "Working directory", process.cwd())
    .action(async (components: string[], options) => {
      const cwd = path.resolve(options.cwd)

      // Check for components.json
      const configPath = path.join(cwd, "components.json")
      const hasConfig = await fs.pathExists(configPath)

      if (!hasConfig) {
        console.log(chalk.red("Error: components.json not found."))
        console.log("Run", chalk.cyan("npx @smicolon/fasla-ui@latest init"), "first.")
        process.exit(1)
      }

      let config = await fs.readJson(configPath)
      const yes = Boolean(options.yes)
      const pm = await detectPackageManager(cwd)
      // A --yes run stops here, before anything is written, when "@/" is a guess.
      const aliasRoot = await aliasRootOrExit(cwd, yes, pm)

      // Fetch registry
      const spinner = ora("Fetching registry...").start()
      let registry
      try {
        registry = await fetchRegistry()
        spinner.succeed("Registry fetched")
      } catch (error) {
        spinner.fail("Failed to fetch registry")
        console.error(chalk.red((error as Error).message))
        process.exit(1)
      }

      // If --all flag, add all components
      if (options.all) {
        components = registry.items.map((item) => item.name)
      }

      // If no components specified, prompt for selection
      if (components.length === 0) {
        // No terminal: the list would be drawn to a pipe and nothing chosen.
        if (!isInteractive()) {
          console.log(chalk.red(nonInteractiveAddNamesMessage()))
          process.exit(1)
        }
        const { selected } = await prompts({
          type: "multiselect",
          name: "selected",
          message: "Which components would you like to add?",
          choices: registry.items.map((item) => ({
            // The effects are registry:ui items; their category says what they are.
            title: `${item.name} ${chalk.gray(`(${item.categories?.includes("effects") ? "effect" : item.type.replace("registry:", "")})`)}`,
            value: item.name,
            description: item.description,
          })),
          hint: "Space to select, Enter to confirm",
        })

        if (!selected || selected.length === 0) {
          console.log(chalk.yellow("No components selected."))
          process.exit(0)
        }

        components = selected
      }

      // Which registry each name is asked from. A free name is its bare name,
      // as ever; a Pro item is "@fasla-pro/<name>", so the two registries can
      // each have an item of the same name. A bare name the free registry
      // doesn't have goes to @fasla-pro only when components.json has that
      // entry and the name is a Pro one; otherwise it gets the Pro notice.
      const freeNames = new Set(registry.items.map((item) => item.name))
      const hasProEntry = Boolean((config.registries as Record<string, unknown> | undefined)?.[PRO_NAMESPACE])
      const validComponents: string[] = []
      const notInRegistry: string[] = []
      const otherNamespaces: string[] = []
      for (const arg of components) {
        const ref = parseRef(arg)
        let id: string | undefined
        if (!ref || (ref.namespace !== undefined && ref.namespace !== FREE_NAMESPACE && ref.namespace !== PRO_NAMESPACE)) {
          otherNamespaces.push(arg)
          continue
        }
        if (ref.namespace === PRO_NAMESPACE) id = `${PRO_NAMESPACE}/${ref.name}`
        else if (freeNames.has(ref.name)) id = ref.name
        else if (ref.namespace === undefined && hasProEntry && isProName(ref.name)) id = `${PRO_NAMESPACE}/${ref.name}`
        if (id === undefined) notInRegistry.push(ref.namespace === FREE_NAMESPACE ? ref.name : arg)
        else if (!validComponents.includes(id)) validComponents.push(id)
      }
      // Names the registry does not have but Fasla Pro does get a notice, not an error.
      const proComponents = notInRegistry.filter(isProName)
      const invalidComponents = [...notInRegistry.filter((c) => !isProName(c)), ...otherNamespaces]

      if (otherNamespaces.length > 0) {
        console.log(
          chalk.yellow(
            `${otherNamespaces.join(", ")}: this command installs from @fasla and @fasla-pro. For another registry, use: npx shadcn@latest add ${otherNamespaces.join(" ")}`
          )
        )
      }

      if (proComponents.length > 0) {
        console.log(chalk.cyan(proNotice(proComponents)))
      }

      const unknown = invalidComponents.filter((c) => !otherNamespaces.includes(c))
      if (unknown.length > 0) {
        console.log(
          chalk.yellow(`Unknown components: ${unknown.join(", ")}`)
        )
      }

      if (validComponents.length === 0) {
        // Only Pro names were asked for: nothing went wrong, there is just nothing to add yet.
        if (invalidComponents.length === 0 && proComponents.length > 0) process.exit(0)
        console.log(chalk.red("No valid components to add."))
        process.exit(1)
      }

      // The Pro entry is read, and its ${VARS} expanded, before anything is asked
      // or fetched, so a missing token or a plain-http address stops the run
      // with nothing written. Free-only runs never read it.
      let proSource: RegistrySource | undefined
      if (validComponents.some((id) => id.startsWith(`${PRO_NAMESPACE}/`))) {
        try {
          proSource = await resolveSource(config, PRO_NAMESPACE, cwd)
        } catch (error) {
          if (!(error instanceof RegistryConfigError)) throw error
          console.log(chalk.red(`Error: ${error.message}`))
          console.log("Nothing was written.")
          process.exit(1)
        }
      }

      // Confirm
      if (!options.yes) {
        // No terminal: a prompt would end the run without a word.
        if (!isInteractive()) {
          console.log(chalk.red(nonInteractiveAddMessage()))
          process.exit(1)
        }
        const { confirm } = await prompts({
          type: "confirm",
          name: "confirm",
          // Asked before the components they use are looked up, so it names
          // them as such rather than giving a count that would be too low.
          message: `Add ${andList(validComponents)}, and the components ${validComponents.length === 1 ? "it uses" : "they use"}?`,
          initial: true,
        })

        if (!confirm) {
          console.log(chalk.yellow("Cancelled."))
          process.exit(0)
        }
      }

      // Only now, with the names checked and the add confirmed, is a 0.3
      // project repaired, so a typo or a failed fetch changes nothing. A
      // repair an earlier run left unfinished is finished first.
      const repaired = await repairIfNeededOrExit(cwd, aliasRoot.root, yes)
      if (repaired) {
        config = repaired
        await safeOrExit(() => writeCnHelper(cwd, config.aliases?.utils ?? "@/lib/utils", aliasRoot.root))
      }
      const componentsAlias: string = effectiveComponentsAlias(config.aliases)
      if (componentsAlias !== (config.aliases?.components || "@/components")) {
        console.log(
          chalk.yellow(
            `components.json has components: "${config.aliases?.components}" and ui: "${config.aliases?.ui}", which puts files in a ui folder inside a ui folder. ` +
              `Writing to ${componentsAlias}/ui instead; set "components" to "${componentsAlias}" in components.json to match.`
          )
        )
      }
      const componentsDir = aliasToPath(componentsAlias, aliasRoot.root)
      await safeOrExit(() => resolveInsideProject(cwd, componentsDir))

      const addSpinner = ora("Resolving dependencies...").start()
      const allDependencies: Set<string> = new Set()
      const baseDir = path.join(cwd, componentsDir)

      // Pull in every registry component the requested ones import, so `add
      // avatar` also writes status-indicator.tsx, which avatar.tsx imports.
      // Dependencies on other Fasla items are full URLs, so the shadcn CLI can
      // follow them too. Map each back to its name here, under the registry this
      // run reads from, the default one (where the published URLs point), or the
      // old host, where older registries pointed.
      const known = new Set(registry.items.map((item) => item.name))
      const bases = [REGISTRY_URL, DEFAULT_REGISTRY_URL, LEGACY_REGISTRY_URL]
      // A dependency is a free item (by URL, as the registries write it, or as
      // @fasla/<name>) or a Pro one (@fasla-pro/<name>, or a URL under the Pro
      // registry): Pro items may need free ones, never the other way round.
      const nameOf = (dep: string) => {
        const free = registryItemName(dep, known, bases)
        if (free) return free
        const id = namespacedDependency(dep, proSource)
        return id !== undefined && (id.startsWith("@") || known.has(id)) ? id : undefined
      }
      const fetchItem = async (id: string): Promise<RegistryItem> => {
        if (!id.startsWith("@")) return fetchComponent(id)
        const item = await fetchFromSource(proSource!, id.slice(PRO_NAMESPACE.length + 1))
        // Named by its id from here on, so it can't be mistaken for a free item of the same name.
        return { ...item, name: id }
      }
      let resolved
      try {
        resolved = await resolveWithDependencies(validComponents, nameOf, fetchItem)
      } catch (error) {
        addSpinner.fail("Failed to resolve components")
        console.error(chalk.red((error as Error).message))
        process.exit(1)
      }
      if (resolved.added.length > 0) {
        addSpinner.info(describeAdded(resolved.added, resolved.neededBy))
      }
      // Theme items are published outside the index and carry CSS, no files:
      // theme-inverse, for content on an inverted surface. The shadcn CLI
      // installs those, below, as `init` installs the theme. Only our own
      // theme items: any other URL the index doesn't list is a dependency this
      // registry can't resolve, and is reported as one.
      const themeItemOf = (dep: string) => {
        const ref = dep.startsWith("@") ? parseRef(dep) : undefined
        if (ref?.namespace === FREE_NAMESPACE) return THEME_ITEMS.includes(ref.name) ? ref.name : undefined
        const name = ownItemName(dep, bases)
        return name !== undefined && THEME_ITEMS.includes(name) ? name : undefined
      }
      const themeItems = [...new Set(resolved.skipped.map(themeItemOf).filter((n) => n !== undefined))]
      const unresolvable = resolved.skipped.filter((dep) => themeItemOf(dep) === undefined)
      if (unresolvable.length > 0) {
        addSpinner.warn(`Not resolvable from this registry, install separately: ${unresolvable.join(", ")}`)
      }

      // Where each registry component lands, for rewriting imports between them.
      const targetDirOf = (name: string) => {
        const item = registry.items.find((i) => i.name === name) ?? resolved.items.find((i) => i.name === name)
        return item ? getTargetDirectory(item.type, baseDir) : undefined
      }

      // A registry:file goes where its own target says: ~/x at the project
      // root. Everything else lands in its type's folder, as it always has.
      const isRootFile = (file: RegistryFile, component: RegistryItem) => file.type === "registry:file" || component.type === "registry:file"
      const targetPathOf = (file: RegistryFile, component: RegistryItem) =>
        isRootFile(file, component)
          ? path.join(cwd, fileTargetPath(file.target, component.name))
          : path.join(getFileDirectory(file, component.type, baseDir), path.basename(file.target || file.path))

      // Every target is worked out, and refused if it leaves the project or is
      // missing, before anything is written.
      try {
        for (const component of resolved.items) for (const file of component.files ?? []) targetPathOf(file, component)
      } catch (error) {
        if (!(error instanceof RegistryConfigError)) throw error
        addSpinner.stop()
        console.log(chalk.red(`Error: ${error.message}`))
        console.log("Nothing was written.")
        process.exit(1)
      }

      // Check every destination before writing any, so a path that leads out of
      // the project, or a destination that is itself a symlink, stops the whole
      // install rather than half of it. Without --overwrite, a file already
      // there will be skipped — it won't be written, so a symlink there is no
      // reason to stop. Whether it exists is decided again when it is written.
      addSpinner.stop()

      // A file of the same name from another library — shadcn's button.tsx —
      // is replaced only when someone says so: asked, yes by default, or with
      // --yes kept, with the command that replaces it. Fasla's own files keep
      // the -o rule below.
      const replace = new Set<string>()
      const kept: { component: string; file: string }[] = []
      if (!options.overwrite) {
        for (const component of resolved.items) {
          for (const file of component.files ?? []) {
            const target = targetPathOf(file, component)
            // Inside the project before anything is read: a symlinked folder
            // could otherwise lead this read to a file outside it.
            await safeOrExit(() => resolveInsideProject(cwd, path.dirname(target)))
            const stat = await fs.lstat(target).catch(() => undefined)
            if (!stat?.isFile()) continue
            const existing = await fs.readFile(target, "utf8")
            if (isFaslaFile(existing, file.content ?? "")) continue
            const name = path.relative(cwd, target)
            if (yes) {
              kept.push({ component: component.name, file: name })
              continue
            }
            const { replaceIt } = await prompts({
              type: "confirm",
              name: "replaceIt",
              message: `${path.basename(target)} exists and isn't Fasla's. Replace it?`,
              initial: true,
            })
            if (replaceIt) replace.add(target)
            else kept.push({ component: component.name, file: name })
          }
        }
      }

      for (const component of resolved.items) {
        for (const file of component.files ?? []) {
          const target = targetPathOf(file, component)
          await safeOrExit(() => checkDestination(cwd, target, Boolean(options.overwrite) || replace.has(target)))
        }
      }

      // Which component wrote each file in this run, so two registry files with
      // the same destination can't replace each other, with or without -o.
      const writtenBy = new Map<string, string>()
      // Components that wrote at least one file. A component whose every file
      // was skipped — kept under --yes, or already there — wasn't added, and
      // the summary mustn't say it was.
      const added = new Set<string>()
      // Components this run brings in only because another one uses them, and
      // whose Fasla file is already in the project: installed, not skipped.
      // `add dialog` after `add button` finds button.tsx there, as it should.
      const present = new Set<string>()
      const keptTargets = new Set(kept.map((k) => path.join(cwd, k.file)))
      // The files each item wrote, for the ones whose summary is a list of files.
      const writtenFiles = new Map<string, string[]>()
      // Why each component wrote nothing, as it happened, so the summary names
      // the real cause: a file already there, a registry entry with no files
      // or no content, or an error.
      const reasons = new Map<string, string[]>()
      const because = (name: string, reason: string) => {
        const list = reasons.get(name) ?? []
        if (!list.includes(reason)) list.push(reason)
        reasons.set(name, list)
      }

      for (const component of resolved.items) {
        const componentName = component.name
        addSpinner.start(`Adding ${componentName}...`)

        try {
          if (!component.files || component.files.length === 0) {
            addSpinner.warn(`${componentName}: No files found`)
            because(componentName, "the registry has no files for it")
            continue
          }

          // Track dependencies
          component.dependencies?.forEach((dep) => allDependencies.add(dep))

          // Write each file
          for (const file of component.files) {
            if (!file.content) {
              addSpinner.warn(`${componentName}: Missing content for ${file.path}`)
              because(componentName, `the registry has no content for ${file.path}`)
              continue
            }

            const targetPath = targetPathOf(file, component)
            const targetDir = path.dirname(targetPath)
            const filename = path.basename(targetPath)
            await fs.ensureDir(targetDir)

            // Transform the content - fix imports. A registry:file is written as it is.
            let content = file.content
            if (!isRootFile(file, component)) {
              // Replace relative imports to utils with the configured path
              const utilsPath = config.aliases?.utils || "@/lib/utils"
              content = content.replace(
                /from ["']\.\.\/.*?lib\/utils["']/g,
                `from "${utilsPath}"`
              )
              content = content.replace(
                /from ["']@\/lib\/utils["']/g,
                `from "${utilsPath}"`
              )
              content = rewriteComponentImports(content, targetDir, targetDirOf)
            }

            // Whether the file may be written is decided as it is written, so
            // one created after the check above is skipped, not truncated.
            const outcome = await installFile(targetPath, content, componentName, {
              overwrite: Boolean(options.overwrite) || replace.has(targetPath),
              writtenBy,
            })
            if (outcome.result === "written") {
              added.add(componentName)
              writtenFiles.set(componentName, [...(writtenFiles.get(componentName) ?? []), path.relative(cwd, targetPath)])
            }
            else if (outcome.result === "exists") {
              if (!validComponents.includes(componentName) && !keptTargets.has(targetPath)) {
                present.add(componentName)
                addSpinner.info(`${componentName}: ${filename} is already there`)
              } else {
                addSpinner.warn(`${componentName}: ${filename} already exists, skipping (use -o to overwrite)`)
                because(componentName, `${filename} is already there`)
              }
            } else if (outcome.result === "duplicate") {
              addSpinner.warn(`${componentName}: ${filename} was already written by ${outcome.by} in this run, skipping`)
              because(componentName, `${filename} was already written by ${outcome.by}`)
            }
          }
        } catch (error) {
          addSpinner.warn(`${componentName}: ${(error as Error).message}`)
          because(componentName, `it failed: ${(error as Error).message}`)
        }
      }

      // A component already there counts neither as added nor as not added.
      const total = resolved.items.length - present.size
      const notAdded = resolved.items.map((item) => item.name).filter((name) => !added.has(name) && !present.has(name))
      const alreadyThere = present.size > 0 ? ` (${[...present].join(", ")} already there)` : ""
      if (notAdded.length === 0) addSpinner.succeed(`Added ${total} component(s)${alreadyThere}`)
      else {
        addSpinner.stop()
        console.log(chalk.yellow(added.size === 0 ? "Added nothing." : `Added ${added.size} of ${total} component(s).`))
        console.log("Not added:")
        for (const name of notAdded) {
          console.log(`  ${name}: ${(reasons.get(name) ?? ["it wrote no files"]).join("; ")}`)
        }
      }

      if (kept.length > 0) {
        console.log(chalk.yellow(`\nKept ${kept.map((k) => k.file).join(", ")}: not Fasla's, so not replaced.`))
        if (yes) {
          const names = [...new Set(kept.map((k) => k.component))].join(" ")
          console.log(`To replace ${kept.length === 1 ? "it" : "them"} with Fasla's: ${chalk.cyan(`npx @smicolon/fasla-ui@latest add ${names} -o`)}`)
        }
      }

      // Show import examples, for what was added. Pro items and registry:file
      // items have no import line to show: they are listed with their files.
      const isFileList = (name: string) => name.startsWith("@") || registry.items.find((i) => i.name === name)?.type === "registry:file"
      const importable = validComponents.filter((name) => added.has(name) && !isFileList(name))
      // Every item that wrote files and has no import line, the ones pulled in as dependencies too.
      const listed = resolved.items.map((item) => item.name).filter((name) => added.has(name) && isFileList(name))
      if (importable.length + listed.length > 0) console.log(chalk.green(`\n${notAdded.length === 0 ? "Components added successfully!" : "Added:"}`))
      if (listed.length > 0) {
        console.log("\nFiles written:")
        for (const name of listed) console.log(`  ${name}: ${(writtenFiles.get(name) ?? []).join(", ")}`)
      }
      if (importable.length > 0) {
        console.log("\nImport them in your code:")
        for (const componentName of importable) {
          const item = registry.items.find((i) => i.name === componentName)
          // A template lands in templates/, under its file's own name.
          const file = resolved.items.find((i) => i.name === componentName)?.files?.[0]
          const importPath = file?.target && getFileDirectory(file, "", "") === "/templates"
            ? `${componentsAlias}/templates/${path.basename(file.target).replace(/\.tsx?$/, "")}`
            : `${getTargetDirectory(item?.type ?? "registry:ui", componentsAlias)}/${componentName}`
          console.log(chalk.cyan(`  import { ... } from "${importPath}"`))
        }
      }

      // The CSS the components need, such as the inverse tokens' mapping. A
      // failure keeps the files, says what to run, and ends the run with an
      // error after the packages are installed.
      let themed = true
      if (themeItems.length > 0 && added.size > 0) {
        const urls = themeItems.map((name) => `${REGISTRY_URL}/${name}.json`)
        const command = themeItemsCommand(urls)
        if (options.install === false) {
          console.log(`\nInstall the CSS these components need:\n  ${chalk.cyan(command)}`)
        } else {
          const themeSpinner = ora(`Installing ${themeItems.join(", ")}...`).start()
          const result = await applyThemeItems(cwd, urls)
          if (result.ok) themeSpinner.succeed(`Installed ${themeItems.join(", ")}`)
          else {
            themeSpinner.fail(`Could not install ${themeItems.join(", ")}`)
            const tail = result.output.trim().split("\n").slice(-15).join("\n")
            if (tail) console.log(chalk.gray(tail))
            console.log(`\nThe components need this CSS to show their colours. Run this to finish:\n  ${chalk.cyan(command)}`)
            themed = false
          }
        }
      }

      // Install what the components import, last, so a failure's command to
      // run is the last thing printed. In the project's package manager: `npm
      // install` in a pnpm project fails, and in a bun or yarn one leaves a
      // second lockfile. A failed install keeps the files written and ends the
      // run with an error.
      // Items that are only registry:files (a guide, a rules file) import
      // nothing, so they don't bring clsx and tailwind-merge along.
      const hasCode = resolved.items.some((item) => item.files?.some((file) => !isRootFile(file, item)))
      const { tailwindMajor } = await detectProjectStyle(cwd, aliasRoot.root)
      const installed =
        hasCode || allDependencies.size > 0
          ? await installComponentPackages(cwd, pm, [...allDependencies], {
              enabled: options.install !== false,
              tailwindMajor,
            })
          : true
      if (!installed || !themed) process.exit(1)
    })
}
