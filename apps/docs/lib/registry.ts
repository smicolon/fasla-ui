import registry from "@fasla-ui/registry.json"

/**
 * Component counts read from the source registry, so the site never states a
 * number the CLI cannot install. registry.json types effects as registry:ui,
 * so the category comes from where the source lives: registry/effects/ for
 * effects, everything else is a primitive.
 */
export type RegistryCategory = "primitives" | "effects"

type RegistryItem = { type: string; files: { path: string }[] }

export function categoryOf(item: RegistryItem): RegistryCategory {
  if (item.files.some((file) => file.path.startsWith("registry/effects/"))) return "effects"
  return "primitives"
}

/**
 * Registry items that are not components: the Fasla logo and the social icons
 * are brand assets the blocks import (registry:ui, no docs page). They stay in
 * the registry and the package, but no count of components includes them.
 */
export const NOT_COMPONENTS: ReadonlySet<string> = new Set(["fasla-logo", "social-icons"])

// The free blocks are registry items too (registry:block); the counts here are
// the components', which the home page, the plan card, the docs introduction
// and the meta descriptions state: 40 today (33 UI primitives, 7 effects). Icon
// Button has its own docs page but ships inside `button`, so it is not counted.
const items = (registry.items as (RegistryItem & { name: string })[]).filter(
  (item) => item.type !== "registry:block" && !NOT_COMPONENTS.has(item.name),
)

export const registryCounts: Record<RegistryCategory, number> & { total: number } = {
  total: items.length,
  primitives: items.filter((item) => categoryOf(item) === "primitives").length,
  effects: items.filter((item) => categoryOf(item) === "effects").length,
}
