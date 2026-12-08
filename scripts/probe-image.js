const https = require("https");
const fs = require("fs");

const html = fs.readFileSync(
  "stitch_charos_services_enterprise_portal/charos_services_limited_homepage/code.html",
  "utf8"
);
const url = (html.match(/https:\/\/lh3\.googleusercontent\.com\/[^"\s]+/) || [])[0];
console.log("url", url);

function get(target, hops = 0) {
  return new Promise((resolve, reject) => {
    const req = https.get(
      target,
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
          Referer: "https://stitch.withgoogle.com/",
        },
      },
      (res) => {
        console.log(hops, res.statusCode, res.headers["content-type"], res.headers.location || "");
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && hops < 5) {
          res.resume();
          const next = new URL(res.headers.location, target).href;
          get(next, hops + 1).then(resolve, reject);
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const buf = Buffer.concat(chunks);
          console.log("bytes", buf.length, "start", buf.slice(0, 12).toString("hex"));
          resolve();
        });
      }
    );
    req.on("error", reject);
  });
}

get(url).catch((error) => {
  console.error(error);
  process.exit(1);
});
