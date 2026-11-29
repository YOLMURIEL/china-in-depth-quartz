import { QuartzConfig } from "./quartz/cfg"

const config: QuartzConfig = {
  configuration: {
    pageTitle: "China in Depth 中国视角",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "google",
    },
    locale: "en-US",
    baseUrl: "yolmuriel.github.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "created",
  },
  plugins: {
    transformers: [],
    filters: [],
    emitters: [],
  },
}

export default config