import Link from "next/link";
import { infoRoutes } from "@/config/routes";
import { siteConfig } from "@/config/site";
import BrandLink from "./BrandLink";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: infoRoutes.about },
      { label: "Privacy Policy", href: infoRoutes.privacy },
      { label: "Terms & Conditions", href: infoRoutes.terms },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: infoRoutes.contact },
      { label: "FAQ", href: infoRoutes.faq },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="px-6 py-10 md:px-10 md:py-12 lg:px-52">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-16">
          <div className="max-w-md">
            <BrandLink
              className="inline-flex"
              imageClassName="mr-3 h-11 w-11 md:h-12 md:w-12"
              titleClassName="text-2xl md:text-3xl"
            />

            <p className="mt-5 text-sm leading-7 text-zinc-400 md:text-base">
              Random generators for movies, restaurants, games, websites, TV
              shows, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-lg font-bold tracking-tight text-white md:text-xl">
                  {column.title}
                </h3>

                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm font-medium text-zinc-400 transition duration-200 hover:text-orange-300 md:text-base md:whitespace-nowrap"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          <nav aria-label="Social links" className="flex items-center gap-5">
            <a
              href={siteConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition duration-200 hover:text-orange-300"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition duration-200 hover:text-orange-300"
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
