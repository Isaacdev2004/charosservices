const fs = require("fs");
const path = require("path");
const https = require("https");

const destDir = path.join(__dirname, "..", "public", "media");

const photos = {
  "95a594a9f2a0.jpg": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2000&q=80",
  "b74104c7d86e.jpg": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1600&q=80",
  "69617d5169bf.jpg": "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1600&q=80",
  "4b72c96a40c8.jpg": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
  "eaad32c902ea.jpg": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
  "1cfad5081cb4.jpg": "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=1600&q=80",
  "2d82c7f93551.jpg": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=80",
  "540e8cdf6baf.jpg": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80",
  "c391c6117e89.jpg": "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80",
  "6afb23520bae.jpg": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80",
  "3d51694a769f.jpg": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80",
  "38310e366901.jpg": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=2000&q=80",
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const request = https.get(
      url,
      { headers: { "User-Agent": "Mozilla/5.0", Accept: "image/jpeg" } },
      (response) => {
        if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
          response.resume();
          download(new URL(response.headers.location, url).href, dest).then(resolve, reject);
          return;
        }
        if (response.statusCode !== 200) {
          response.resume();
          reject(new Error(`${response.statusCode} ${url}`));
          return;
        }
        const chunks = [];
        response.on("data", (chunk) => chunks.push(chunk));
        response.on("end", () => {
          const body = Buffer.concat(chunks);
          const magic = body.slice(0, 4).toString("hex");
          const isImage = magic.startsWith("ffd8") || magic.startsWith("89504e47") || magic.startsWith("52494646");
          if (!isImage) {
            reject(new Error(`not an image ${magic} ${url}`));
            return;
          }
          fs.writeFileSync(dest, body);
          resolve(body.length);
        });
      }
    );
    request.on("error", reject);
  });
}

(async () => {
  const entries = Object.entries(photos);
  const results = await Promise.allSettled(
    entries.map(async ([file, url]) => {
      const size = await download(url, path.join(destDir, file));
      return `${file} ${size}`;
    })
  );
  for (const result of results) {
    if (result.status === "fulfilled") console.log(result.value);
    else console.error("FAIL", result.reason.message);
  }
  if (results.some((result) => result.status === "rejected")) process.exit(1);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
