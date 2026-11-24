import createMDX from "@next/mdx"
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js"
import createNextIntlPlugin from "next-intl/plugin"
import rehypePrettyCode from "rehype-pretty-code"
import rehypeSlug from "rehype-slug"
import remarkGfm from "remark-gfm"

/** @type {import('rehype-pretty-code').Options} */
const prettyCodeOptions = {
  theme: "github-dark",
  keepBackground: true,
}

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug, [rehypePrettyCode, prettyCodeOptions]],
  },
})

/**
 * The launch-day switch for the Blocks section's "Install blocks" page (see
 * lib/pro-install-page.ts, which holds the same rule for the sidebar and the
 * sitemap). Its file is `page.pro.tsx`: Next builds it only when `pro.tsx` is a
 * page extension, so with the switch off the page does not exist and its
 * address answers 404. On in `next dev`; in a build only when
 * NEXT_PUBLIC_PRO_INSTALL_PAGE is "1".
 */
export function proInstallPageEnabled(phase, env = process.env) {
  return env.NEXT_PUBLIC_PRO_INSTALL_PAGE === "1" || phase === PHASE_DEVELOPMENT_SERVER
}

const pageExtensions = ["js", "jsx", "mdx", "ts", "tsx"]

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  pageExtensions,
  transpilePackages: ["@smicolon/fasla-ui"],
  // Storybook will be copied to /components during build
  trailingSlash: true,
}

const withNextIntl = createNextIntlPlugin("./i18n/request.ts")

export default function config(phase) {
  return withNextIntl(
    withMDX({
      ...nextConfig,
      pageExtensions: proInstallPageEnabled(phase) ? [...pageExtensions, "pro.tsx"] : pageExtensions,
      // Inlined into every bundle as a constant, so with the switch off the
      // page's route is dropped from the client code, not just hidden.
      env: { NEXT_PUBLIC_PRO_INSTALL_PAGE: proInstallPageEnabled(phase) ? "1" : "0" },
    }),
  )
}
