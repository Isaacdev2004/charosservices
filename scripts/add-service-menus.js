const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "..", "content", "pages");

const divisions = [
  {
    href: "/services/it-digital",
    icon: "dns",
    title: "IT &amp; Digital Consultancy",
    text: "Strategy, cloud infrastructure, cybersecurity, ERP &amp; CAFM systems.",
    short: "01. IT &amp; Digital",
  },
  {
    href: "/services/health-safety",
    icon: "health_and_safety",
    title: "Health, Safety &amp; CDM",
    text: "Risk assessments, CDM 2015 compliance, environmental &amp; ISO support.",
    short: "02. Health, Safety &amp; CDM",
  },
  {
    href: "/services/fm-consultancy",
    icon: "architecture",
    title: "FM Consultancy",
    text: "FM audits, procurement, asset lifecycle planning &amp; cost optimisation.",
    short: "03. FM Consultancy",
  },
  {
    href: "/services/integrated-fm",
    icon: "engineering",
    title: "Integrated FM Operations",
    text: "Hard &amp; soft FM delivery, PPM, helpdesk &amp; statutory compliance.",
    short: "04. Integrated FM",
  },
  {
    href: "/services/manufacturing",
    icon: "precision_manufacturing",
    title: "Manufacturing &amp; Engineering",
    text: "Feasibility, factory layout, commissioning &amp; operational readiness.",
    short: "05. Manufacturing",
  },
];

function megaMenu() {
  const cards = divisions
    .map(
      (item) => `          <a href="${item.href}" data-division-link="${item.href}" class="group p-md rounded-sm bg-surface-subtle hover:bg-sage-surface border border-border-subtle transition-colors duration-state-change">
            <span class="material-symbols-outlined text-primary text-headline-sm mb-xs" aria-hidden="true">${item.icon}</span>
            <h3 class="font-headline text-label-lg text-on-surface group-hover:text-primary mb-xxs">${item.title}</h3>
            <p class="font-body text-caption text-body-ink">${item.text}</p>
          </a>`
    )
    .join("\n");

  return `    <div id="services-mega-menu" class="hidden border-t border-border-subtle bg-surface shadow-md">
      <div class="max-w-7xl mx-auto px-md lg:px-xl py-xl">
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-lg">
${cards}
        </div>
      </div>
    </div>`;
}

function servicesTrigger(active) {
  const linkClass = active
    ? "font-label text-label-md text-primary border-b-2 border-primary py-xs"
    : "font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change py-xs";
  return `<span class="inline-flex items-center gap-xxs">
            <a href="/services" class="${linkClass}">Our Services</a>
            <button id="services-menu-btn" type="button" aria-expanded="false" aria-controls="services-mega-menu" aria-label="Show service divisions" class="inline-flex items-center justify-center rounded-full text-on-surface hover:text-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <span class="material-symbols-outlined text-body-lg" aria-hidden="true">expand_more</span>
            </button>
          </span>`;
}

function mobileDivisionLinks() {
  return divisions
    .map(
      (item) =>
        `        <a href="${item.href}" class="font-label text-label-md text-on-surface pl-md">${item.short}</a>`
    )
    .join("\n");
}

for (const file of fs.readdirSync(dir).filter((name) => name.endsWith(".html"))) {
  let html = fs.readFileSync(path.join(dir, file), "utf8");
  let changed = false;

  if (!html.includes('id="services-menu-btn"')) {
    const replaced = html.replace(
      /<a href="\/services" class="([^"]*)">Our Services<\/a>/,
      (full, cls) => servicesTrigger(/border-primary/.test(cls))
    );
    if (replaced === html) {
      console.log("NO SERVICES LINK", file);
    } else {
      html = replaced;
      changed = true;
    }
  }

  if (!html.includes('id="services-mega-menu"')) {
    const menu = megaMenu();
    if (html.includes('id="mobile-drawer"')) {
      html = html.replace('<div id="mobile-drawer"', `${menu}\n    <div id="mobile-drawer"`);
    } else {
      html = html.replace("</header>", `${menu}\n  </header>`);
    }
    changed = true;
  }

  const drawerStart = html.indexOf('id="mobile-drawer"');
  const drawerEnd = drawerStart >= 0 ? html.indexOf("</nav>", drawerStart) : -1;
  if (drawerStart >= 0 && drawerEnd >= 0 && !html.slice(drawerStart, drawerEnd).includes("/services/it-digital")) {
    const region = html.slice(drawerStart, drawerEnd);
    const servicesLink = region.match(/<a href="\/services"[\s\S]*?<\/a>/);
    if (servicesLink) {
      const insertAt = drawerStart + region.indexOf(servicesLink[0]) + servicesLink[0].length;
      html = `${html.slice(0, insertAt)}\n${mobileDivisionLinks()}${html.slice(insertAt)}`;
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(path.join(dir, file), html);
    console.log("updated", file);
  } else {
    console.log("unchanged", file);
  }
}
