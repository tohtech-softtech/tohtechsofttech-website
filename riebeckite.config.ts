import { defineConfig } from "@riebeckite/core";
import { breadcrumbs } from "@riebeckite/plugin-breadcrumbs";
import { hoverPreview } from "@riebeckite/plugin-hover-preview";
import { lightbox } from "@riebeckite/plugin-lightbox";
import { mdx } from "@riebeckite/plugin-mdx";
import { navigation } from "@riebeckite/plugin-navigation";
import { obsidianMarkdown } from "@riebeckite/plugin-obsidian-markdown";
import { richEmbed } from "@riebeckite/plugin-rich-embed";
import { seo } from "@riebeckite/plugin-seo";
import { softtechTheme } from "./themes/softtech/index";

export default defineConfig({
  site: {
    title: "東北工業大学 ソフトウェア技術研究会",
    description: "",
    baseUrl: "",
    locale: "ja",
  },
  content: {
    directory: "content",
  },
  spa: true,
  theme: softtechTheme(),
  plugins: [
    obsidianMarkdown(),
    seo({ sitemap: true, robots: true }),
    mdx({ trusted: true }),
    breadcrumbs(),
    navigation({
      items: [
        { label: "トップ", href: "/" },
        { label: "活動の様子", href: "/activities" },
        { label: "入部 ・ お問い合わせ", href: "/join" },
        { label: "部員", href: "/members" },
      ],
    }),
    lightbox({ selectorClass: "rr-lightbox-trigger" }),
    hoverPreview({ delay: 120, excerptLength: 160, selector: 'a[href^="/"]' }),
    richEmbed({ providers: ["youtube"] }),
  ],
});
