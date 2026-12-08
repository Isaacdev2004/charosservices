const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const https = require("https");
const http = require("http");

const root = path.join(__dirname, "..");
const sourceRoot = path.join(root, "stitch_charos_services_enterprise_portal");
const contentDir = path.join(root, "content", "pages");
const publicBrand = path.join(root, "public", "brand");
const publicMedia = path.join(root, "public", "media");

const pages = [
  { dir: "charos_services_limited_homepage", slug: "home", route: "/" },
  { dir: "charos_services_limited_about_us", slug: "about", route: "/about" },
  { dir: "charos_services_limited_our_services", slug: "services", route: "/services" },
  { dir: "charos_services_limited_industries", slug: "industries", route: "/industries" },
  { dir: "charos_services_limited_projects_case_studies", slug: "projects", route: "/projects" },
  { dir: "charos_services_limited_insights_resources", slug: "insights", route: "/insights" },
  { dir: "charos_services_limited_contact_consultation", slug: "contact", route: "/contact" },
  { dir: "division_01_it_digital_technology_consultancy", slug: "it-digital", route: "/services/it-digital" },
  { dir: "division_02_health_safety_environmental_cdm", slug: "health-safety", route: "/services/health-safety" },
  { dir: "division_03_facilities_management_consultancy", slug: "fm-consultancy", route: "/services/fm-consultancy" },
  { dir: "division_04_integrated_fm_operations", slug: "integrated-fm", route: "/services/integrated-fm" },
  { dir: "division_05_manufacturing_start_up_engineering", slug: "manufacturing", route: "/services/manufacturing" },
];

const FILE_ROUTES = {
  "homepage/Homepage.html": "/",
  "about-us/AboutUs.html": "/about",
  "our-services/OurServices.html": "/services",
  "industries/Industries.html": "/industries",
  "projects/Projects.html": "/projects",
  "insights/Insights.html": "/insights",
  "contact/Contact.html": "/contact",
  "service-it/ITConsultancy.html": "/services/it-digital",
  "service-hse/HSEConsultancy.html": "/services/health-safety",
  "service-fm-consultancy/FMConsultancy.html": "/services/fm-consultancy",
  "service-fm-operations/IntegratedFM.html": "/services/integrated-fm",
  "service-manufacturing/ManufacturingConsultancy.html": "/services/manufacturing",
};

const DIVISION = {
  "division-it": "/services/it-digital",
  "division-hse": "/services/health-safety",
  "division-fm-consultancy": "/services/fm-consultancy",
  "division-fm-ops": "/services/integrated-fm",
  "division-manufacturing": "/services/manufacturing",
};

const DRAWER_LINKS = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Our Services"],
  ["/industries", "Industries"],
  ["/projects", "Projects"],
  ["/insights", "Insights"],
  ["/contact", "Contact"],
];

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function anchorLabel(inner) {
  return decode(inner.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function legalRoute(label) {
  if (/privacy policy/i.test(label)) return "/privacy-policy";
  if (/cookie policy/i.test(label)) return "/cookie-policy";
  if (/terms\s*(&|and)\s*conditions/i.test(label)) return "/terms-and-conditions";
  return null;
}

function mapHref(href, label, pageSlug) {
  if (/^(mailto:|tel:|https?:|data:)/i.test(href)) return href;
  const legal = legalRoute(label);
  if (legal) return legal;

  const hashIndex = href.indexOf("#");
  const rawPath = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const hash = hashIndex >= 0 ? href.slice(hashIndex + 1) : "";
  const filePath = rawPath.replace(/^\.\//, "").replace(/^(\.\.\/)+/, "");

  if (filePath && FILE_ROUTES[filePath]) {
    if (DIVISION[hash]) return DIVISION[hash];
    if (hash === "industries") return "/industries";
    if (hash === "projects") return "/projects";
    if (hash === "about") return "/about";
    if (hash === "divisions") return "/services";
    if (hash === "compliance") return "/#compliance";
    if (hash === "contact") return "/contact";
    if (hash) {
      const base = FILE_ROUTES[filePath];
      return base === "/" ? `/#${hash}` : `${base}#${hash}`;
    }
    return FILE_ROUTES[filePath];
  }

  if (filePath && !hash) return href;

  if (hash === "top") {
    if (/request a consultation/i.test(label)) return "/contact";
    if (/^home$/i.test(label) || /^charos/i.test(label)) return "/";
    return "#top";
  }

  if (hash === "business-model" || hash === "leadership" || hash === "consultation-form") {
    return `#${hash}`;
  }

  if (/^explore our services/i.test(label)) return "/services";
  if (/^explore it /i.test(label)) return "/services/it-digital";
  if (/^explore hse /i.test(label)) return "/services/health-safety";
  if (/^explore fm /i.test(label)) return "/services/fm-consultancy";
  if (/^explore integrated /i.test(label)) return "/services/integrated-fm";
  if (/^explore manufacturing /i.test(label)) return "/services/manufacturing";
  if (/^discover our company/i.test(label)) return "/about";

  if (DIVISION[hash]) {
    if (pageSlug === "services" && /^\d+\./.test(label)) return `#${hash}`;
    return DIVISION[hash];
  }

  if (hash === "about" || /^about us$/i.test(label)) return "/about";
  if (hash === "industries" || /^industries/i.test(label)) return "/industries";
  if (hash === "projects" || /^projects/i.test(label)) return "/projects";
  if (hash === "compliance" || /compliance/i.test(label)) return "/#compliance";
  if (hash === "divisions" || /our five divisions/i.test(label)) return "/services";
  if (
    hash === "contact" ||
    /^(contact$|request a consultation|discuss |speak to |improve your |request an |start your |consult on )/i.test(label)
  ) {
    return "/contact";
  }

  return hash ? `#${hash}` : href;
}

function rewriteAnchors(html, pageSlug) {
  return html.replace(/<a\b([^>]*?)href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/gi, (full, before, href, after, inner) => {
    const next = mapHref(href, anchorLabel(inner), pageSlug);
    if (next === href) return full;
    return `<a${before}href="${next}"${after}>${inner}</a>`;
  });
}

function linkServicesMenu(html, pageSlug) {
  return html.replace(/<button id="services-menu-btn"([^>]*)>[\s\S]*?<\/button>/i, (full, attrs) => {
    const active = pageSlug === "services";
    const linkClass = active
      ? "font-label text-label-md text-primary border-b-2 border-primary py-xs hover:text-primary-hover transition-colors duration-state-change"
      : "font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change py-xs";
    return `<span class="inline-flex items-center gap-xxs">
            <a href="/services" class="${linkClass}">Our Services</a>
            <button id="services-menu-btn" type="button" aria-expanded="false" aria-controls="services-mega-menu" aria-label="Show service divisions" class="inline-flex items-center justify-center rounded-full text-on-surface hover:text-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <span class="material-symbols-outlined text-body-lg" aria-hidden="true">expand_more</span>
            </button>
          </span>`;
  });
}

function injectMobileNav(html) {
  if (html.includes('id="mobile-menu-btn"')) return html;
  const headerStart = html.indexOf("<header");
  const headerEnd = html.indexOf("</header>");
  if (headerStart < 0 || headerEnd < 0) return html;
  let header = html.slice(headerStart, headerEnd);
  const button = `
        <button id="mobile-menu-btn" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer" class="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-on-surface border border-border-subtle hover:bg-sage-surface transition-colors duration-state-change">
          <span class="material-symbols-outlined text-headline-sm" aria-hidden="true">menu</span>
        </button>`;
  const drawer = `
    <div id="mobile-drawer" class="hidden lg:hidden border-t border-border-subtle bg-surface px-md py-lg">
      <nav aria-label="Mobile navigation" class="flex flex-col gap-md">
        <a href="/" class="font-label text-label-lg text-on-surface">Home</a>
        <a href="/about" class="font-label text-label-lg text-on-surface">About Us</a>
        <a href="/services" class="font-label text-label-lg text-primary">Our Services</a>
        <a href="/industries" class="font-label text-label-lg text-on-surface">Industries</a>
        <a href="/projects" class="font-label text-label-lg text-on-surface">Projects</a>
        <a href="/insights" class="font-label text-label-lg text-on-surface">Insights</a>
        <a href="/contact" class="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-xl py-sm font-label text-label-lg">Contact</a>
      </nav>
    </div>
  `;
  const lastDiv = header.lastIndexOf("</div>");
  if (lastDiv < 0) return html;
  header = `${header.slice(0, lastDiv)}${button}\n${header.slice(lastDiv)}${drawer}`;
  return html.slice(0, headerStart) + header + html.slice(headerEnd);
}

function ensureDrawerLink(html, href, label) {
  const marker = 'id="mobile-drawer"';
  const start = html.indexOf(marker);
  if (start < 0) return html;
  const navClose = html.indexOf("</nav>", start);
  if (navClose < 0) return html;
  const region = html.slice(start, navClose);
  if (region.includes(`href="${href}"`)) return html;
  const link = `        <a href="${href}" class="font-label text-label-lg text-on-surface">${label}</a>\n`;
  const ctaRel = region.search(/<a [^>]*rounded-full bg-primary/);
  const insertAt = ctaRel >= 0 ? start + ctaRel : navClose;
  return html.slice(0, insertAt) + link + html.slice(insertAt);
}

function ensureInsightsFooter(html) {
  const footerStart = html.lastIndexOf("<footer");
  if (footerStart < 0) return html;
  const footer = html.slice(footerStart);
  if (footer.includes('href="/insights"') || footer.includes(">Insights")) return html;
  const updated = footer.replace(
    /(<li><a href="\/projects" class="([^"]*)">Projects &amp; Case Studies<\/a><\/li>)/,
    (match, _li, cls) =>
      `${match}\n            <li><a href="/insights" class="${cls}">Insights &amp; Resources</a></li>`
  );
  return html.slice(0, footerStart) + updated;
}

function extractBody(html) {
  const bodyStart = html.indexOf("<body");
  const openEnd = html.indexOf(">", bodyStart);
  const bodyEnd = html.lastIndexOf("</body>");
  let inner = html.slice(openEnd + 1, bodyEnd);
  inner = inner.replace(/<script[\s\S]*?<\/script>/gi, "");
  return inner.trim();
}

function extractMeta(html) {
  const title = decode((html.match(/<title>([^<]*)<\/title>/i) || [, ""])[1].trim());
  const description = decode(
    (html.match(/<meta name="description" content="([^"]*)"/i) || [, ""])[1].trim()
  );
  return { title, description };
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      resolve();
      return;
    }
    const lib = url.startsWith("https") ? https : http;
    const request = lib.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        response.resume();
        const nextUrl = new URL(response.headers.location, url).href;
        download(nextUrl, dest).then(resolve, reject);
        return;
      }
      if (response.statusCode !== 200) {
        response.resume();
        reject(new Error(`${response.statusCode} ${url}`));
        return;
      }
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on("finish", () => file.close(resolve));
      file.on("error", reject);
    });
    request.on("error", reject);
    request.setTimeout(20000, () => request.destroy(new Error(`timeout ${url}`)));
  });
}

async function main() {
  fs.mkdirSync(contentDir, { recursive: true });
  fs.mkdirSync(publicBrand, { recursive: true });
  fs.mkdirSync(publicMedia, { recursive: true });

  const logoFiles = new Map();
  const remoteFiles = new Map();
  const remoteJobs = [];

  const prepared = pages.map((page) => {
    const raw = fs.readFileSync(path.join(sourceRoot, page.dir, "code.html"), "utf8");
    const meta = extractMeta(raw);
    let html = extractBody(raw);

    html = html.replace(/src="data:image\/(png|jpeg|jpg|webp);base64,([^"]+)"/gi, (full, ext, data) => {
      const hash = crypto.createHash("sha1").update(data).digest("hex").slice(0, 12);
      const filename = `logo-${hash}.${ext === "jpeg" ? "jpg" : ext}`;
      if (!logoFiles.has(hash)) {
        fs.writeFileSync(path.join(publicBrand, filename), Buffer.from(data, "base64"));
        logoFiles.set(hash, filename);
      }
      return `src="/brand/${logoFiles.get(hash)}"`;
    });

    html = html.replace(/src="(https:\/\/lh3\.googleusercontent\.com\/[^"]+)"/g, (full, url) => {
      const hash = crypto.createHash("sha1").update(url).digest("hex").slice(0, 12);
      const filename = `${hash}.jpg`;
      if (!remoteFiles.has(url)) {
        remoteFiles.set(url, filename);
        remoteJobs.push(
          download(url, path.join(publicMedia, filename)).catch((error) => {
            console.warn("IMAGE FAIL", error.message);
            remoteFiles.set(url, null);
          })
        );
      }
      return `src="__REMOTE__${hash}"`;
    });

    html = rewriteAnchors(html, page.slug);
    html = linkServicesMenu(html, page.slug);
    html = injectMobileNav(html);
    for (const [href, label] of DRAWER_LINKS) html = ensureDrawerLink(html, href, label);
    html = ensureInsightsFooter(html);

    return { ...page, ...meta, html };
  });

  await Promise.all(remoteJobs);

  const meta = [];
  for (const page of prepared) {
    const html = page.html.replace(/src="__REMOTE__([a-f0-9]+)"/g, (full, hash) => {
      const match = [...remoteFiles.entries()].find(([, file]) => file && file.startsWith(hash));
      if (!match) {
        const original = [...remoteFiles.keys()].find(
          (url) => crypto.createHash("sha1").update(url).digest("hex").slice(0, 12) === hash
        );
        return `src="${original || ""}"`;
      }
      return `src="/media/${match[1]}"`;
    });
    fs.writeFileSync(path.join(contentDir, `${page.slug}.html`), html);
    meta.push({
      slug: page.slug,
      route: page.route,
      title: page.title,
      description: page.description,
    });
    console.log("wrote", page.slug, html.length);
  }

  fs.writeFileSync(path.join(root, "content", "meta.json"), JSON.stringify(meta, null, 2));
  const logo = fs.readdirSync(publicBrand)[0];
  if (logo && logo !== "logo.png") {
    fs.copyFileSync(path.join(publicBrand, logo), path.join(publicBrand, "logo.png"));
  }
  console.log("logos", logoFiles.size, "photos", [...remoteFiles.values()].filter(Boolean).length);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
