const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "stitch_charos_services_enterprise_portal");
const target = process.argv[2];
const html = fs.readFileSync(path.join(root, target, "code.html"), "utf8");

const bodyStart = html.indexOf("<body");
const bodyEnd = html.lastIndexOf("</body>");
let body = html.slice(bodyStart, bodyEnd);

body = body.replace(/<script[\s\S]*?<\/script>/gi, "\n<!--SCRIPT-->\n");
body = body.replace(/src="data:image[^"]*"/g, 'src="[BASE64]"');
body = body.replace(/href="data:[^"]*"/g, 'href="[DATA]"');

const lines = body.split(/\n/).map((l) => l.trimEnd());
for (const line of lines) {
  if (line.length > 400) {
    console.log(line.slice(0, 400) + " …");
  } else {
    console.log(line);
  }
}
