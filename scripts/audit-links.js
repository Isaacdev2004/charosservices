const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content", "pages");
const allowed = new Set([
  "/",
  "/about",
  "/services",
  "/services/it-digital",
  "/services/health-safety",
  "/services/fm-consultancy",
  "/services/integrated-fm",
  "/services/manufacturing",
  "/industries",
  "/projects",
  "/insights",
  "/contact",
  "/#compliance",
  "#top",
  "#business-model",
  "#leadership",
  "#consultation-form",
  "#division-it",
  "#division-hse",
  "#division-fm-consultancy",
  "#division-fm-ops",
  "#division-manufacturing",
]);

const bad = [];
for (const file of fs.readdirSync(dir)) {
  const html = fs.readFileSync(path.join(dir, file), "utf8");
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http")) continue;
    if (!allowed.has(href)) bad.push(`${file} ${href}`);
  }
}
console.log(bad.length ? bad.join("\n") : "all hrefs ok");
const home = fs.readFileSync(path.join(dir, "home.html"), "utf8");
const servicesLink = home.match(/<a href="\/services" class="([^"]*)">Our Services<\/a>/);
console.log("home services class:", servicesLink && servicesLink[1]);
const svc = fs.readFileSync(path.join(dir, "services.html"), "utf8");
const pills = [...svc.matchAll(/<a href="(#[^"]+)"[^>]*>\s*([^<]*01\.|[^<]*02\.|[^<]*03\.|[^<]*04\.|[^<]*05\.)/g)];
console.log("service jump sample", [...svc.matchAll(/href="(#division-[^"]+)"/g)].map((m) => m[1]).join(", "));
