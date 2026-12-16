import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/content/navigation";
import { site } from "@/content/site";

function NavColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="font-display text-sm font-semibold text-white">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white/70 no-underline transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function isPlaceholder(value: string) {
  return !value || value.includes("[") || value.toLowerCase().includes("placeholder");
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const showEmail = !isPlaceholder(site.contact.email);
  const showPhone = !isPlaceholder(site.contact.phone);
  const showAddress = !isPlaceholder(site.contact.address);
  const showLinkedIn = Boolean(site.social.linkedin);
  const showApp = Boolean(site.appUrl);

  return (
    <footer className="bg-brand-900 text-white">
      <div className="container-site section-pad grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Image
            src="/brand/seminarroom-logo.svg"
            alt="Seminarroom"
            width={160}
            height={36}
            className="h-8 w-auto brightness-0 invert"
          />
          <p className="mt-4 max-w-sm text-sm text-white/70">{site.tagline}</p>
          <dl className="mt-6 space-y-2 text-sm text-white/70">
            {showEmail ? (
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a href={`mailto:${site.contact.email}`} className="hover:text-accent">
                    {site.contact.email}
                  </a>
                </dd>
              </div>
            ) : null}
            {showPhone ? (
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a href={`tel:${site.contact.phone.replace(/\s+/g, "")}`} className="hover:text-accent">
                    {site.contact.phone}
                  </a>
                </dd>
              </div>
            ) : null}
            {showAddress ? (
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{site.contact.address}</dd>
              </div>
            ) : null}
          </dl>
          <ul className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            {site.social.instagram ? (
              <li>
                <a
                  href={site.social.instagram}
                  className="text-accent hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Instagram
                </a>
              </li>
            ) : null}
            {site.social.facebook ? (
              <li>
                <a
                  href={site.social.facebook}
                  className="text-accent hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Facebook
                </a>
              </li>
            ) : null}
            {showLinkedIn ? (
              <li>
                <a
                  href={site.social.linkedin}
                  className="text-accent hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </a>
              </li>
            ) : null}
          </ul>
        </div>
        <NavColumn title="Programs" links={footerNav.programs} />
        <NavColumn title="Audiences" links={footerNav.audiences} />
        <NavColumn title="Company" links={[...footerNav.company, ...footerNav.legal]} />
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          {showApp ? (
            <a href={site.appUrl} className="text-accent hover:underline" rel="noopener noreferrer">
              Seminarroom App
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
