const fs = require("fs");
const path = require("path");

const pagesDir = path.join(__dirname, "..", "content", "pages");
const contact = fs.readFileSync(path.join(pagesDir, "contact.html"), "utf8");

let header = contact.slice(0, contact.indexOf("<main"));
header = header.replace(
  '<a href="#top" class="font-label text-label-md text-primary border-b-2 border-primary py-xs">Contact</a>',
  '<a href="/contact" class="font-label text-label-md text-on-surface hover:text-primary transition-colors duration-state-change">Contact</a>'
);
header = header.replace('href="#consultation-form"', 'href="/contact"');
header = header.replace(/\s*<a href="#top" class="font-label text-label-lg text-primary">Contact<\/a>/, "");

let footer = contact.slice(contact.indexOf("<footer"));
footer = footer
  .replace('href="/#compliance" class="hover:text-on-dark-band">Privacy Policy', 'href="/privacy-policy" class="hover:text-on-dark-band">Privacy Policy')
  .replace('href="/#compliance" class="hover:text-on-dark-band">Cookie Policy', 'href="/cookie-policy" class="hover:text-on-dark-band">Cookie Policy')
  .replace('href="/#compliance" class="hover:text-on-dark-band">Terms &amp; Conditions', 'href="/terms-and-conditions" class="hover:text-on-dark-band">Terms &amp; Conditions');

function p(text) {
  return `<p>${text}</p>`;
}

function ul(items) {
  return `<ul class="list-disc pl-lg flex flex-col gap-xs">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function section(title, inner) {
  return `<section class="flex flex-col gap-sm">
            <h2 class="font-headline text-headline-sm text-on-surface">${title}</h2>
            <div class="flex flex-col gap-sm font-body text-body-lg text-body-ink">${inner}</div>
          </section>`;
}

function related(current) {
  const links = [
    ["privacy-policy", "Privacy Policy"],
    ["cookie-policy", "Cookie Policy"],
    ["terms-and-conditions", "Terms &amp; Conditions"],
  ];
  return links
    .map(([slug, label]) => {
      const active = slug === current;
      const cls = active
        ? "inline-flex items-center rounded-full bg-primary text-on-primary px-lg py-xs font-label text-label-md"
        : "inline-flex items-center rounded-full border border-border-subtle px-lg py-xs font-label text-label-md text-on-surface hover:text-primary";
      return `<a href="/${slug}" class="${cls}">${label}</a>`;
    })
    .join("\n            ");
}

function page({ slug, crumb, title, lede, sections }) {
  const markedFooter = footer.replace(
    `href="/${slug}" class="hover:text-on-dark-band"`,
    `href="/${slug}" class="text-on-dark-band"`
  );
  return `${header}
  <main id="top" class="flex-1">
    <section class="bg-sage-surface py-band border-b border-border-subtle">
      <div class="max-w-7xl mx-auto px-md lg:px-xl flex flex-col gap-md">
        <nav aria-label="Breadcrumb" class="flex items-center gap-xs font-caption text-caption text-body-ink">
          <a href="/" class="hover:underline">Home</a>
          <span aria-hidden="true">/</span>
          <span class="text-on-sage-surface font-label">${crumb}</span>
        </nav>
        <h1 class="font-display text-display-lg-mobile md:text-display-lg text-on-sage-surface text-balance max-w-3xl">${title}</h1>
        <p class="font-body text-body-lg text-body-ink max-w-2xl">${lede}</p>
        <p class="font-caption text-caption text-body-ink">Last updated 8 December 2026</p>
      </div>
    </section>
    <section class="py-band">
      <div class="max-w-3xl mx-auto px-md lg:px-xl flex flex-col gap-xl">
        ${sections.join("\n        ")}
        <div class="flex flex-wrap gap-sm pt-md border-t border-border-subtle">
            ${related(slug)}
        </div>
      </div>
    </section>
  </main>

  ${markedFooter}`;
}

const privacy = page({
  slug: "privacy-policy",
  crumb: "Privacy Policy",
  title: "Privacy Policy",
  lede: "This policy explains how Charos Services Limited uses personal information when you use this website or ask us to discuss a project.",
  sections: [
    section(
      "Who we are",
      p("Charos Services Limited is the controller of personal information collected through this website. Our office is Mataab Business Centre, 11 Henley Street, Birmingham, B11 1JB, United Kingdom. For privacy questions, email <a href=\"mailto:info@charosservices.co.uk\" class=\"text-primary underline\">info@charosservices.co.uk</a> or call +447863192306.")
    ),
    section(
      "Information we collect",
      p("We collect the details you choose to give us. The consultation form asks for your name, company, business email, telephone number, country, industry, service division, project type, estimated budget, preferred contact method, and a description of the work. You also confirm that we may use those details to respond. You can contact us by email or telephone instead of using the form.") +
        p("Please do not include special-category information, such as health data, in a website enquiry unless it is essential to the request.") +
        p("This website does not run its own analytics or advertising tools. Our hosting provider may keep ordinary technical logs, such as an IP address and the page requested, so the site can operate and be kept secure. The contact page embeds Google Maps, and the site loads icon fonts from Google. Those services receive the technical data needed to deliver the map or the icons. See the <a href=\"/cookie-policy\" class=\"text-primary underline\">Cookie Policy</a>.")
    ),
    section(
      "How we use it",
      ul([
        "To reply to your enquiry and pass it to the relevant division.",
        "To prepare a proposal or carry out work if we are instructed.",
        "To keep a record of the enquiry and of any engagement that follows.",
        "To meet legal duties, including tax, accounting, and health and safety duties that apply to a project.",
      ]) +
        p("We do not sell personal information, and we do not use the website form to build a marketing mailing list.")
    ),
    section(
      "Why we are allowed to use it",
      p("Where you tick the consent box on the consultation form, we rely on that consent to use the details to respond. You can withdraw consent at any time by emailing us. Withdrawal does not affect use that has already taken place.") +
        p("We also rely on the steps needed before a contract, and on our legitimate interest in answering business enquiries and running the website securely. Where the law requires us to keep a record, we rely on that legal duty.")
    ),
    section(
      "Who we share it with",
      p("We share information with people who need it for the purpose you contacted us: the Charos team handling the enquiry, suppliers who host or support the website, and professional advisers. We may also disclose information where the law requires it.") +
        p("Google receives technical data when the map or icon font is loaded. Their use of that data is covered by Google’s own policies.")
    ),
    section(
      "Where information is processed",
      p("We are based in the United Kingdom and we handle enquiries from the UK and elsewhere. If a supplier processes information outside the UK, we use them only where the transfer is permitted by UK data protection law.")
    ),
    section(
      "How long we keep it",
      p("We keep enquiry details while we are dealing with the request. If no engagement follows, we aim to delete or anonymise them within 24 months, unless we need them for longer to establish, exercise, or defend a legal claim. If we are instructed, we keep project records for the life of the work and for any further period required by UK law, including tax and accounting rules.")
    ),
    section(
      "Your rights",
      p("You can ask us for a copy of your personal information, to correct it, to delete it, to restrict how we use it, or to object to certain uses. Where we rely on consent, you can withdraw it. Where we rely on a contract or consent, you can ask for a portable copy of the information you gave us.") +
        p("To use these rights, email <a href=\"mailto:info@charosservices.co.uk\" class=\"text-primary underline\">info@charosservices.co.uk</a>. You can also complain to the Information Commissioner’s Office at <a href=\"https://ico.org.uk\" class=\"text-primary underline\" target=\"_blank\" rel=\"noopener noreferrer\">ico.org.uk</a>.")
    ),
    section(
      "Children",
      p("This website is written for businesses and professional contacts. It is not directed at children, and we do not knowingly collect information from anyone under 18 through the consultation form.")
    ),
    section(
      "Changes",
      p("We will post any update on this page and change the date at the top. The current version applies from that date.")
    ),
  ],
});

const cookies = page({
  slug: "cookie-policy",
  crumb: "Cookie Policy",
  title: "Cookie Policy",
  lede: "This policy explains the cookies and similar technologies used on the Charos Services Limited website.",
  sections: [
    section(
      "What cookies are",
      p("Cookies are small text files a site can store on your device. Similar technologies include local storage. Some are needed for a page to work. Others remember choices or measure how a site is used.")
    ),
    section(
      "Cookies set by this website",
      p("Charos Services Limited does not set analytics, advertising, or social-media cookies on this website. We do not use a cookie to track you from page to page for marketing.") +
        p("The site can still be used if your browser blocks optional cookies. Strictly necessary cookies, if a host or your browser sets any so the page can load, do not require consent under UK law.")
    ),
    section(
      "Google Maps",
      p("The <a href=\"/contact\" class=\"text-primary underline\">contact page</a> shows a Google Map of our Birmingham office. When that map loads, Google may set or read its own cookies and receive your IP address and device details. Those cookies belong to Google, not to Charos. You can read Google’s policy at <a href=\"https://policies.google.com/privacy\" class=\"text-primary underline\" target=\"_blank\" rel=\"noopener noreferrer\">policies.google.com/privacy</a> and control cookies in your browser.")
    ),
    section(
      "Fonts and icons",
      p("The text typefaces are delivered with the website itself. The icon set is loaded from Google Fonts (fonts.googleapis.com). That request lets Google see that your browser asked for the icon file. It is not used by Charos as an analytics cookie.")
    ),
    section(
      "How to control cookies",
      ul([
        "Use your browser settings to block or delete cookies. Browser help pages explain how to do this in Chrome, Edge, Firefox, and Safari.",
        "Blocking every cookie can stop embedded content, including the office map, from loading.",
        "The map is optional. The office address, email, and telephone number are written on the contact page as well.",
      ])
    ),
    section(
      "Personal information",
      p("Where a cookie or an embedded service identifies you, that information is also covered by our <a href=\"/privacy-policy\" class=\"text-primary underline\">Privacy Policy</a>.")
    ),
    section(
      "Changes",
      p("If we add a non-essential cookie, such as analytics, we will update this page first and ask for consent where UK law requires it.")
    ),
  ],
});

const terms = page({
  slug: "terms-and-conditions",
  crumb: "Terms &amp; Conditions",
  title: "Terms &amp; Conditions",
  lede: "These terms apply to your use of the Charos Services Limited website. A paid engagement is governed by the contract we agree with you, not by this page alone.",
  sections: [
    section(
      "Who we are",
      p("This website is operated by Charos Services Limited, Mataab Business Centre, 11 Henley Street, Birmingham, B11 1JB, United Kingdom. Contact us at <a href=\"mailto:info@charosservices.co.uk\" class=\"text-primary underline\">info@charosservices.co.uk</a> or +447863192306.")
    ),
    section(
      "Using the website",
      p("You may use the site to read about our services and to send a genuine enquiry. You must not misuse it. That includes trying to break or overload the site, probing it without permission, or uploading anything unlawful through the consultation form.") +
        p("We may suspend or change the site, or any page, where we need to for security, maintenance, or a change in our services.")
    ),
    section(
      "Information on the site",
      p("The pages describe the kind of consultancy, facilities management, and manufacturing support we provide. They are general information. They are not advice for your organisation, and they are not an offer that you can accept simply by using the site.") +
        p("Project examples show the type of work we undertake. They are not a promise that a particular result, saving, or timescale will apply to you.")
    ),
    section(
      "Enquiries and contracts",
      p("Sending the consultation form, an email, or a telephone message asks us to contact you. It does not instruct us to start work and it does not create a contract.") +
        p("Consultancy, facilities management, health and safety, CDM, IT, and manufacturing work starts only when both sides have agreed the scope, fees, and terms in writing. That agreement, including any proposal you accept, governs the engagement. If that agreement and this page conflict on the same point, the agreement applies.")
    ),
    section(
      "Fees",
      p("Fees, expenses, and payment terms are set out in the proposal or contract for the work. Nothing on this website is a quotation unless we confirm it in writing for a named scope.")
    ),
    section(
      "Intellectual property",
      p("The site design, text, and logo belong to Charos Services Limited or our licensors. You may read and share links to the pages. You may not copy the site, or a substantial part of it, for commercial use without our written permission.") +
        p("Material we prepare for a client under a contract is covered by that contract.")
    ),
    section(
      "Third-party services",
      p("The contact page includes a Google Map, and the site loads icons from Google Fonts. Those services have their own terms. A link to another website does not mean we control or endorse that site.")
    ),
    section(
      "Liability",
      p("We take care to keep the website accurate, but we do not warrant that it is complete, error-free, or always available. To the extent the law allows, we are not liable for loss arising only from your use of, or inability to use, the website.") +
        p("Nothing on this page limits liability for death or personal injury caused by negligence, for fraud or fraudulent misrepresentation, or for any other liability that UK law does not allow us to exclude. Liability for paid work is dealt with in the engagement contract.")
    ),
    section(
      "Privacy",
      p("Our use of personal information is described in the <a href=\"/privacy-policy\" class=\"text-primary underline\">Privacy Policy</a>. Cookies and the map embed are described in the <a href=\"/cookie-policy\" class=\"text-primary underline\">Cookie Policy</a>.")
    ),
    section(
      "Law and disputes",
      p("These terms are governed by the law of England and Wales. The courts of England and Wales will hear disputes about them. If you are a consumer and the law of your country gives you a right to bring a claim in your local courts, that right is not affected.")
    ),
    section(
      "Changes",
      p("We may update these terms by posting a new version on this page. The date at the top shows when they were last changed. The version in force when you use the site applies to that use. A contract already agreed is not changed by an update to this page.")
    ),
  ],
});

fs.writeFileSync(path.join(pagesDir, "privacy-policy.html"), privacy);
fs.writeFileSync(path.join(pagesDir, "cookie-policy.html"), cookies);
fs.writeFileSync(path.join(pagesDir, "terms-and-conditions.html"), terms);

const replacements = [
  ['href="/#compliance" class="hover:text-on-dark-band">Privacy Policy', 'href="/privacy-policy" class="hover:text-on-dark-band">Privacy Policy'],
  ['href="/#compliance" class="hover:text-on-dark-band">Cookie Policy', 'href="/cookie-policy" class="hover:text-on-dark-band">Cookie Policy'],
  ['href="/#compliance" class="hover:text-on-dark-band">Terms &amp; Conditions', 'href="/terms-and-conditions" class="hover:text-on-dark-band">Terms &amp; Conditions'],
];

for (const file of fs.readdirSync(pagesDir).filter((name) => name.endsWith(".html"))) {
  if (file === "privacy-policy.html" || file === "cookie-policy.html" || file === "terms-and-conditions.html") continue;
  let html = fs.readFileSync(path.join(pagesDir, file), "utf8");
  let next = html;
  for (const [from, to] of replacements) next = next.split(from).join(to);
  if (file === "contact.html") {
    next = next.replace(
      "in accordance with the Privacy Policy.",
      'in accordance with the <a href="/privacy-policy" class="text-primary underline">Privacy Policy</a>.'
    );
  }
  if (next !== html) {
    fs.writeFileSync(path.join(pagesDir, file), next);
    console.log("links", file);
  }
}

const divisionLegal =
  '<a href="/privacy-policy" class="hover:text-on-dark-band">Privacy Policy</a>\n        <a href="/cookie-policy" class="hover:text-on-dark-band">Cookie Policy</a>\n        <a href="/terms-and-conditions" class="hover:text-on-dark-band">Terms &amp; Conditions</a>\n        <a href="/services" class="hover:text-on-dark-band">All Divisions</a>';

for (const file of ["it-digital.html", "health-safety.html", "fm-consultancy.html", "integrated-fm.html", "manufacturing.html"]) {
  const full = path.join(pagesDir, file);
  let html = fs.readFileSync(full, "utf8");
  const from = '<a href="/services" class="hover:text-on-dark-band">All Divisions</a>';
  if (!html.includes("/privacy-policy") && html.includes(from)) {
    html = html.replace(from, divisionLegal);
    fs.writeFileSync(full, html);
    console.log("division footer", file);
  }
}

const insightsPath = path.join(pagesDir, "insights.html");
let insights = fs.readFileSync(insightsPath, "utf8");
const insightsFrom = '<a href="#top" class="font-caption text-caption text-on-dark-band hover:text-sage-surface">Top ↑</a>';
if (!insights.includes("/privacy-policy") && insights.includes(insightsFrom)) {
  insights = insights.replace(
    insightsFrom,
    `<span class="flex flex-wrap items-center justify-center gap-lg">
          <a href="/privacy-policy" class="hover:text-on-dark-band">Privacy Policy</a>
          <a href="/cookie-policy" class="hover:text-on-dark-band">Cookie Policy</a>
          <a href="/terms-and-conditions" class="hover:text-on-dark-band">Terms &amp; Conditions</a>
          ${insightsFrom}
        </span>`
  );
  fs.writeFileSync(insightsPath, insights);
  console.log("insights footer");
}

console.log("wrote legal pages");
