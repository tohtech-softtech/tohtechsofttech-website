import { Article, ArticleBody, ArticleContent } from "@riebeckite/honox/ui";
import { Breadcrumbs } from "@riebeckite/plugin-breadcrumbs";
import { PoweredByRiebeckite } from "./powered-by-riebeckite";

export function SiteArticle() {
  return (
    <Article class="site-article">
      <ArticleContent>
        <Breadcrumbs />
        <ArticleBody />
        <PoweredByRiebeckite />
      </ArticleContent>
    </Article>
  );
}
