const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "stitch_charos_services_enterprise_portal");
const dirs = fs
  .readdirSync(root)
  .filter((d) => fs.existsSync(path.join(root, d, "code.html")));

const outDir = path.join(__dirname, "scripts-out");
fs.mkdirSync(outDir, { recursive: true });

for (const d of dirs) {
  const html = fs.readFileSync(path.join(root, d, "code.html"), "utf8");
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  if (!scripts.length) continue;
  fs.writeFileSync(path.join(outDir, d + ".js"), scripts.join("\n\n/* --- */\n\n"));
  console.log(d, scripts.map((s) => s.length).join(","));
}
