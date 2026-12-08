const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "stitch_charos_services_enterprise_portal");
const target = process.argv[2];
const html = fs.readFileSync(path.join(root, target, "code.html"), "utf8");
const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
let m;
while ((m = re.exec(html))) {
  const attrs = m[1];
  const href = (attrs.match(/href="([^"]*)"/) || [])[1] || "";
  const text = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 90);
  if (href.startsWith("http") || href.startsWith("data:")) continue;
  console.log(href + "  |  " + text);
}
