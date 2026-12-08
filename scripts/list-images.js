const fs = require("fs");
const path = require("path");
const dir = path.join(__dirname, "..", "content", "pages");
const seen = new Map();
for (const file of fs.readdirSync(dir)) {
  const html = fs.readFileSync(path.join(dir, file), "utf8");
  for (const match of html.matchAll(/<img src="([^"]+)" alt="([^"]*)"/g)) {
    const key = match[1] + " | " + match[2];
    if (!seen.has(key)) seen.set(key, []);
    seen.get(key).push(file);
  }
}
for (const [key, files] of seen) console.log(files.join(",") + " :: " + key);
