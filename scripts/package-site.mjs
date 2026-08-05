import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const output = path.join(root, "out");
const dist = path.join(root, "dist");

async function prepareHtml(htmlPath) {
  let html = await readFile(htmlPath, "utf8");
  const stylesheetPattern = /<link rel="stylesheet" href="([^"]+)"[^>]*>/g;
  const stylesheets = [...html.matchAll(stylesheetPattern)];

  for (const match of stylesheets) {
    const cssPath = path.join(output, match[1].replace(/^\//, ""));
    const css = await readFile(cssPath, "utf8");
    html = html.replace(match[0], `<style>${css}</style>`);
  }

  return html
    .replace(/<link rel="preload"[^>]+as="script"[^>]*>/g, "")
    .replace(/<script[^>]*src="[^"]+"[^>]*><\/script>/g, "")
    .replace(/<script>self\.__next_f\.push\([\s\S]*?<\/script>/g, "");
}

const homepage = await prepareHtml(path.join(output, "index.html"));
const reviewPage = await prepareHtml(path.join(output, "review.html"));
const privacyPage = await prepareHtml(path.join(output, "privacy.html"));
const businessInformationPage = await prepareHtml(path.join(output, "business-information.html"));
const websiteTermsPage = await prepareHtml(path.join(output, "website-terms.html"));
const notFoundPage = await prepareHtml(path.join(output, "404.html"));
const robotsText = await readFile(path.join(output, "robots.txt"), "utf8");
const sitemapXml = await readFile(path.join(output, "sitemap.xml"), "utf8");
const socialImage = await readFile(path.join(output, "opengraph-image.svg"), "utf8");
const favicon = await readFile(path.join(output, "favicon.svg"), "utf8");
const founderImage = (await readFile(path.join(root, "public", "andrew-english.webp"))).toString("base64");
const handlerTemplate = await readFile(path.join(root, "scripts", "site-handler-template.mjs"), "utf8");
const handler = handlerTemplate
  .replace("__HOMEPAGE_JSON__", () => JSON.stringify(homepage))
  .replace("__REVIEW_PAGE_JSON__", () => JSON.stringify(reviewPage))
  .replace("__PRIVACY_PAGE_JSON__", () => JSON.stringify(privacyPage))
  .replace("__BUSINESS_INFORMATION_PAGE_JSON__", () => JSON.stringify(businessInformationPage))
  .replace("__WEBSITE_TERMS_PAGE_JSON__", () => JSON.stringify(websiteTermsPage))
  .replace("__NOT_FOUND_PAGE_JSON__", () => JSON.stringify(notFoundPage))
  .replace("__ROBOTS_TEXT_JSON__", () => JSON.stringify(robotsText))
  .replace("__SITEMAP_XML_JSON__", () => JSON.stringify(sitemapXml))
  .replace("__SOCIAL_IMAGE_JSON__", () => JSON.stringify(socialImage))
  .replace("__FAVICON_JSON__", () => JSON.stringify(favicon))
  .replace("__FOUNDER_IMAGE_JSON__", () => JSON.stringify(founderImage));

await rm(dist, { recursive: true, force: true });
await mkdir(path.join(dist, "server"), { recursive: true });
await mkdir(path.join(dist, ".openai"), { recursive: true });
await cp(path.join(root, ".openai", "hosting.json"), path.join(dist, ".openai", "hosting.json"));
await writeFile(path.join(dist, "package.json"), '{"type":"module"}\n');
await writeFile(path.join(dist, "server", "index.js"), handler);
