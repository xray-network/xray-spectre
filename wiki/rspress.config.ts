import { defineConfig } from "@rspress/core"
import { remarkOutlineHeadings } from "./plugins/remark-outline-headings"
import { documentationSections } from "./src/navigation"

export default defineConfig({
  root: "src/pages",
  outDir: "build/developers/xray-spectre",
  base: "/developers/xray-spectre/",
  siteOrigin: "https://wiki.xraynetwork.io",
  icon: "/xray-x.svg",
  themeDir: "src/theme",
  title: "XRAY/Spectre",
  // The XRAY wordmark in each theme's text color (black on light, white on dark) with its orange ray; the product
  // name follows it inside the logo box (src/theme/NavTitle.tsx), so the logo and the name are one unit.
  logo: { light: "/xray-logo-light.svg", dark: "/xray-logo-dark.svg" },
  logoText: "Spectre",
  description: "Evidence-backed implementation protocol for humans and coding agents.",
  i18nSource: source => ({
    ...source,
    editLinkText: { ...source.editLinkText, en: "Edit on GitHub" }
  }),
  head: [
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:title", content: "XRAY/Spectre — Every change leaves a trace" }],
    ["meta", { property: "og:description", content: "Evidence-backed implementation protocol for humans and coding agents." }],
    ["meta", { property: "og:image", content: "https://wiki.xraynetwork.io/developers/xray-spectre/og.png" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: "https://wiki.xraynetwork.io/developers/xray-spectre/og.png" }],
    ["link", { rel: "apple-touch-icon", href: "/developers/xray-spectre/xray-icon-180.png" }]
  ],
  route: { cleanUrls: true },
  markdown: { remarkPlugins: [remarkOutlineHeadings] },
  themeConfig: {
    fallbackHeadingTitle: false,
    darkMode: "dark",
    enableAppearanceAnimation: false,
    editLink: {
      docRepoBaseUrl: "https://github.com/xray-network/spectre/edit/main/wiki/src/pages"
    },
    socialLinks: [
      {
        icon: "github",
        mode: "link",
        content: "https://github.com/xray-network/spectre"
      }
    ],
    sidebar: Object.fromEntries(
      documentationSections.flatMap(({ paths, sidebar }) =>
        paths.map(path => [path, sidebar])
      )
    )
  }
})
