import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-surface text-on-surface font-body flex items-center">
      <div className="max-w-7xl mx-auto px-md lg:px-xl py-band flex flex-col gap-lg">
        <p className="font-label text-label-md text-primary uppercase">Page not found</p>
        <h1 className="font-display text-display-lg-mobile md:text-display-md text-on-surface">
          This page is not part of the Charos site.
        </h1>
        <p className="font-body text-body-lg text-body-ink max-w-xl">
          The address does not match a page in the portal. Return home, or go straight to services or contact.
        </p>
        <div className="flex flex-wrap gap-md">
          <Link href="/" className="inline-flex items-center rounded-full bg-primary text-on-primary px-xl py-sm font-label text-label-lg hover:bg-primary-hover">
            Back to Home
          </Link>
          <Link href="/services" className="inline-flex items-center rounded-full bg-sage-surface text-on-surface px-xl py-sm font-label text-label-lg">
            Our Services
          </Link>
          <Link href="/contact" className="inline-flex items-center rounded-full border border-border-subtle px-xl py-sm font-label text-label-lg">
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
