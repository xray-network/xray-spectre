import type { Sidebar } from "@rspress/core"

// A single section hides the tabs; each additional section gets its own menu.
export const documentationSections = [
  {
    text: "Docs",
    href: "/",
    paths: ["/", "/installation", "/concepts", "/commands", "/example", "/versioning", "/protocol", "/license"],
    icon: "M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9",
    sidebar: [
      {
        text: "Get started",
        collapsible: true,
        collapsed: false,
        items: [
          { text: "Overview", link: "/" },
          { text: "Installation", link: "/installation" },
          { text: "Core concepts", link: "/concepts" },
        ],
      },
      {
        text: "Reference",
        collapsible: true,
        collapsed: true,
        items: [
          { text: "Commands", link: "/commands" },
          { text: "Example repository", link: "/example" },
          { text: "Versioning", link: "/versioning" },
          { text: "Releases", link: "/protocol/" },
          { text: "License", link: "/license" },
        ],
      },
    ]
  }
] satisfies { text: string; href: string; paths: string[]; icon: string; sidebar: Sidebar[string] }[]
