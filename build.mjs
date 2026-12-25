// Run with Node from the project root. Only dist/ is intended for publication.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = file => readFileSync(file, "utf8");
const data = runInNewContext(read("js/projects.js") +
  "\n({ projects, releasedProjects, clientWork, webBuilds })");
const { projects, releasedProjects, clientWork, webBuilds } = data;
const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
let html = read("index.html");

// The interactive grids replace these basic lists when JavaScript starts.
function fallback(id, records, getLinks) {
  const entries = records.map(record => {
    const links = getLinks(record).map(({label, url}) => {
      if (new URL(url).protocol !== "https:") throw Error("Invalid link " + url);
      return '<a href="' + escape(url) + '">' + escape(label) + '</a>';
    });
    return "<li><strong>" + escape(record.title || record.name) + "</strong> — " +
      escape(record.description || record.services || record.idea) + " " + links.join(" · ") + "</li>";
  });
  const target = 'id="' + id + '"></div>';
  if (!html.includes(target)) throw Error("Missing grid " + id);
  html = html.replace(target, () => 'id="' + id + '"><ul class="fallback-list">' +
    entries.join("\n") + "</ul></div>");
}
fallback("release-grid", releasedProjects, item => item.links || []);
fallback("client-grid", clientWork, item => [
  ...(item.websiteUrl ? [{label: "Website", url: item.websiteUrl}] : []),
  ...(item.extraLink ? [item.extraLink] : []),
  ...(item.socials || [])
]);
fallback("web-grid", webBuilds, item => [{
  label: item.isLive ? "Live site" : item.url.endsWith("/website_design") ? "Design gallery" : "Demo",
  url: item.url
}]);
fallback("gallery", projects, () => []);
html = html.replace(/<noscript>\s*<p>View [\s\S]*?<\/noscript>/, "")
  .replace("Enable JavaScript to browse the concepts or ", "You can also ");

const origin = process.env.SITE_URL || (process.env.NETLIFY ? process.env.URL : "");
const output = (name, content) => writeFileSync("dist/" + name, content);
mkdirSync("dist", {recursive:true});
for (const dir of ["assets", "css", "js"]) {
  cpSync(dir, "dist/" + dir, {recursive:true, filter: path => {
    // Six original thumbnails have been superseded by higher-resolution JPGs.
    return !path.endsWith(".webp") || !existsSync(path.slice(0, -5) + ".jpg") ||
      read("js/projects.js").includes(path.replaceAll("\\", "/"));
  }});
}
let robots = "User-agent: *\nAllow: /\n";
if (origin) {
  const base = new URL("/", origin).href;
  if (!base.startsWith("https://")) throw Error("SITE_URL must use HTTPS");
  html = html.replace('content="assets/images/last-light.webp"', 'content="' + base + 'assets/images/last-light.webp"')
    .replace("</head>", '  <link rel="canonical" href="' + base + '">\n  <meta property="og:url" content="' + base + '">\n</head>');
  output("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + base + '</loc></url></urlset>');
  robots += "Sitemap: " + base + "sitemap.xml\n";
}
output("robots.txt", robots);
output("index.html", html);
output("_headers", "/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n");
