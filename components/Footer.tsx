import Image from "next/image";
import Link from "next/link";
import type { SVGProps } from "react";

const productLinks = [
  { label: "Window Film", href: "https://www.sunkool.in/window-film" },
  { label: "Paint Protection", href: "https://www.sunkool.in/ppf" },
  { label: "Ultra Edge", href: "https://www.sunkool.in/ultra-edge" },
  { label: "Compare & Configure", href: "https://www.sunkool.in/compare" },
];

const ownershipLinks = [
  { label: "Warranty", href: "https://www.sunkool.in/warranty" },
  { label: "Contact", href: "https://www.sunkool.in/contact" },
  { label: "Regulations", href: "https://www.sunkool.in/regulations" },
];

const companyLinks = [
  { label: "Our Journey", href: "https://www.sunkool.in/our-journey" },
  { label: "Blog", href: "https://www.sunkool.in/blog" },
  { label: "Become a Dealer", href: "https://www.sunkool.in/become-dealer" },
];

const legalLinks = [
  { label: "Terms & Conditions", href: "https://www.sunkool.in/terms-and-conditions" },
  { label: "Privacy Policy", href: "https://www.sunkool.in/privacy-policy" },
  { label: "Disclaimer", href: "https://www.sunkool.in/disclaimer" },
  { label: "Contact", href: "https://www.sunkool.in/contact" },
];

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M14.5 8.5h2V5.2h-2.3c-2.2 0-3.7 1.5-3.7 3.9v2H8.5v3.2h2v6.7h3.3v-6.7h2.4l.4-3.2h-2.8V9.4c0-.6.3-.9 1-.9Z" />
    </svg>
  );
}

function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3" y="6.5" width="18" height="11" rx="3.5" />
      <path d="M10.5 9.7v4.6l4.2-2.3-4.2-2.3Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path
        d="M7.5 10v6.2M7.5 7.5v.01M11.3 16.2V10M11.3 12.7c0-1.5 1-2.7 2.4-2.7 1.5 0 2.3 1 2.3 2.9v3.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/sunkool_india", Icon: InstagramIcon },
  {
    label: "Facebook",
    href: "https://www.facebook.com/people/Sunkool-India/61585242487476/?rdid=cjGh4cLp43f5PUaz&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1MHPqZzJYL%2F",
    Icon: FacebookIcon,
  },
  { label: "YouTube", href: "https://www.youtube.com/@sunkool", Icon: YouTubeIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/authwall?trk=bf&trkInfo=AQFYsZzQtL-2uwAAAaAysjVYRfiPXAvbHnzq4iB2gK7YW7Po3zelVXPojYo2DtnitaXTTmV9eWpS-ohNvcnR9GMqpuZFBMf0GiQVgicNr3BIZ3nOXz3FnB61EgPmInf29ehagyc=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2Fsunkool-solution%2F",
    Icon: LinkedInIcon,
  },
];

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="eyebrow font-bold text-fog">{heading}</p>
      <ul className="mt-5 flex flex-col gap-3.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[15px] font-bold text-silver-soft transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-black">
      <span className="footer-glow-line" aria-hidden="true" />
      <div className="container-lux grid grid-cols-1 gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-8">
        <div className="max-w-sm">
          <a href="https://sunkool.in" aria-label="SUNKOOL home" className="inline-block">
            <Image
              src="/logo.png"
              alt="SUNKOOL"
              width={220}
              height={55}
              className="h-20 w-auto object-contain brightness-110"
            />
          </a>
          <p className="mt-4 text-[15px] font-bold leading-relaxed text-silver-soft">
            Engineered to defeat heat. Premium automotive films and nano-ceramic heat
            rejection technology, engineered for extreme conditions.
          </p>

          <div className="mt-6 flex flex-col gap-1.5 text-[15px] font-bold text-silver-soft">
            <a href="tel:+917028146972" className="w-fit transition-colors hover:text-white">
              +91 7028146972
            </a>
            <a
              href="mailto:info@sunkool.in"
              className="w-fit transition-colors hover:text-white"
            >
              info@sunkool.in
            </a>
            <p className="max-w-xs text-white">
              Sunkool Solution 32/33, Mayfair, Near AIR, Congress Nagar, Nagpur - 440012,
              Maharashtra
            </p>
          </div>

          <div className="mt-7">
            <p className="eyebrow font-bold text-fog">Follow Us</p>
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-silver-soft transition-colors hover:border-kool/60 hover:text-kool"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <FooterColumn heading="Products" links={productLinks} />
        <FooterColumn heading="Ownership" links={ownershipLinks} />
        <FooterColumn heading="Company" links={companyLinks} />
      </div>

      <div className="border-t border-white/10">
        <div className="container-lux flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-fog">
            &copy; {year} SUNKOOL. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-silver-soft transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
