import fs from "fs";
import path from "path";

export type PageMeta = {
  slug: string;
  route: string;
  title: string;
  description: string;
};

export type PageContent = PageMeta & { html: string };

const contentRoot = path.join(process.cwd(), "content");

export function getPage(slug: string): PageContent {
  const meta = JSON.parse(fs.readFileSync(path.join(contentRoot, "meta.json"), "utf8")) as PageMeta[];
  const entry = meta.find((item) => item.slug === slug);
  if (!entry) {
    throw new Error(`Unknown page: ${slug}`);
  }
  const html = fs.readFileSync(path.join(contentRoot, "pages", `${slug}.html`), "utf8");
  return { ...entry, html };
}
