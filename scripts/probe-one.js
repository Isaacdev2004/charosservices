const https = require("https");

const url = process.argv[2];

function get(target, hops = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(target, { headers: { "User-Agent": "Mozilla/5.0", Accept: "*/*" } }, (res) => {
        console.log(hops, res.statusCode, res.headers["content-type"], (res.headers.location || "").slice(0, 140));
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && hops < 6) {
          res.resume();
          get(new URL(res.headers.location, target).href, hops + 1).then(resolve, reject);
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const b = Buffer.concat(chunks);
          console.log("len", b.length, "hex", b.slice(0, 16).toString("hex"));
          resolve();
        });
      })
      .on("error", reject);
  });
}

get(url).catch((error) => {
  console.error(error);
  process.exit(1);
});
