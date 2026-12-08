const fs = require("fs");
const path = require("path");
const https = require("https");

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { "User-Agent": UA } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          resolve(get(res.headers.location));
          return;
        }
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      })
      .on("error", reject);
  });
}

async function main() {
  const out = path.join(__dirname, "..", "app", "fonts");
  fs.mkdirSync(out, { recursive: true });
  const families = [
    ["Inter", [400, 500, 600], "inter"],
    ["Plus Jakarta Sans", [500, 600, 700], "plus-jakarta-sans"],
  ];
  for (const [family, weights, name] of families) {
    for (const weight of weights) {
      const cssUrl = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&display=swap`;
      const css = (await get(cssUrl)).toString("utf8");
      const block = css.split("/*").slice(1).find((part) => part.slice(0, part.indexOf("*/")).trim() === "latin");
      if (!block) throw new Error(`missing latin ${name} ${weight}`);
      const declared = /font-weight:\s*([0-9 ]+)/.exec(block)[1];
      const raw = /src:\s*url\(([^)]+)\)/.exec(block)[1].trim();
      const src = raw.replace(/^['"]|['"]$/g, "");
      const buf = await get(src);
      const magic = buf.subarray(0, 4).toString("ascii");
      if (magic !== "wOF2") throw new Error(`not woff2 ${name} ${weight}`);
      const file = path.join(out, `${name}-${weight}.woff2`);
      fs.writeFileSync(file, buf);
      console.log("saved", name, declared, buf.length, src);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
