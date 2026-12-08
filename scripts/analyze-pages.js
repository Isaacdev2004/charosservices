const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "stitch_charos_services_enterprise_portal");
const dirs = fs
  .readdirSync(root)
  .filter((d) => fs.existsSync(path.join(root, d, "code.html")));

const hrefs = new Set();

for (const d of dirs) {
  const html = fs.readFileSync(path.join(root, d, "code.html"), "utf8");
  const re = /href="([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    if (!m[1].startsWith("http")) hrefs.add(d + " => " + m[1]);
  }
  const imgs = (html.match(/<img /g) || []).length;
  const b64 = (html.match(/data:image/g) || []).length;
  const scripts = (html.match(/<script>/g) || []).length;
  const forms = (html.match(/<form/g) || []).length;
  const buttons = (html.match(/<button/g) || []).length;
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1];
  console.log(
    "PAGE",
    d,
    "imgs",
    imgs,
    "b64",
    b64,
    "inlineScripts",
    scripts,
    "forms",
    forms,
    "buttons",
    buttons
  );
  console.log(" TITLE", title);

  const bodyStart = html.indexOf("<body");
  const bodyTagEnd = html.indexOf(">", bodyStart);
  console.log(" BODY OPEN", html.slice(bodyStart, bodyTagEnd + 1));
}

console.log("\n--- HREFS ---");
[...hrefs].sort().forEach((h) => console.log(h));
