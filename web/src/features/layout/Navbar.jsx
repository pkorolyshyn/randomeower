"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { infoRoutes } from "@/config/routes";
import BrandLink from "./BrandLink";
import {
  desktopNavigationLinks,
  mobileFooterLinks,
  mobileNavigationGroups,
} from "./navigation.config";

const focusableSelector =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  const isActive = (href) => pathname === href;

  const openMenu = () => {
    setIsOpen(true);
  };

  const closeMenu = ({ restoreFocus = true } = {}) => {
    setIsOpen(false);

    if (restoreFocus) {
      window.setTimeout(() => {
        menuButtonRef.current?.focus();
      }, 0);
    }
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  const handleDrawerKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }

    if (event.key !== "Tab" || !drawerRef.current) {
      return;
    }

    const focusableElements = Array.from(
      drawerRef.current.querySelectorAll(focusableSelector),
    );

    if (!focusableElements.length) {
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    }

    if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  return (
    <nav className="flex !h-[72px] items-center bg-black px-4 py-5 text-white shadow-md md:px-8">
      <BrandLink
        className="mr-auto flex h-8 items-center no-underline outline-none focus-visible:ring-2 focus-visible:ring-[#ff9550]/60"
        imageClassName="mr-2 h-12 w-12 md:h-14 md:w-14"
        titleClassName="text-xl md:text-3xl"
        priority
      />

      <button
        ref={menuButtonRef}
        type="button"
        onClick={openMenu}
        className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#ff9550]/70 bg-[#120804] text-[#ff9550] outline-none transition hover:border-[#ff9f5d] hover:bg-[#1d0d06] hover:text-[#ffad73] focus-visible:ring-2 focus-visible:ring-[#ff9550]/60 xl:hidden"
        aria-label="Open navigation menu"
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
      >
        <span className="flex flex-col gap-1.5" aria-hidden="true">
          <span className="block h-[2px] w-[18px] rounded-full bg-current" />
          <span className="block h-[2px] w-[18px] rounded-full bg-current" />
          <span className="block h-[2px] w-[18px] rounded-full bg-current" />
        </span>
      </button>

      <div
        className={clsx(
          "fixed inset-0 z-40 bg-black/65 backdrop-blur-sm transition-opacity duration-300 xl:hidden",
          {
            "pointer-events-auto opacity-100": isOpen,
            "pointer-events-none opacity-0": !isOpen,
          },
        )}
        aria-hidden="true"
        onClick={() => closeMenu()}
      />

      <aside
        id="mobile-navigation"
        ref={drawerRef}
        role="dialog"
        aria-modal={isOpen || undefined}
        aria-hidden={!isOpen}
        inert={!isOpen}
        aria-label="Mobile navigation"
        onKeyDown={handleDrawerKeyDown}
        className={clsx(
          "fixed inset-y-0 right-0 z-50 flex w-[92vw] max-w-[390px] flex-col overflow-hidden rounded-l-[2rem] border-l border-white/10 bg-neutral-950/95 text-white shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-out xl:hidden",
          {
            "translate-x-0": isOpen,
            "translate-x-full": !isOpen,
          },
        )}
      >
        <div className="relative overflow-hidden border-b border-white/10 px-5 pb-5 pt-5">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#ff8f3c]/12 blur-3xl"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -bottom-20 left-10 h-36 w-36 rounded-full bg-white/8 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex items-center gap-3">
            <BrandLink
              className="flex min-w-0 flex-1 items-center gap-3 no-underline outline-none focus-visible:ring-2 focus-visible:ring-[#ff9550]/60"
              onClick={() => closeMenu({ restoreFocus: false })}
              imageClassName="h-12 w-12 rounded-2xl"
              titleClassName="truncate text-2xl"
              showTagline
              priority
            />

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => closeMenu()}
              className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ff9550]/75 bg-[#120804] text-[#ff9550] outline-none transition hover:border-[#ff9f5d] hover:bg-[#1d0d06] hover:text-[#ffad73] focus-visible:ring-2 focus-visible:ring-[#ff9550]/60"
              aria-label="Close navigation menu"
            >
              <span
                className="absolute h-[2.5px] w-[16px] rotate-45 rounded-full bg-current"
                aria-hidden="true"
              />
              <span
                className="absolute h-[2.5px] w-[16px] -rotate-45 rounded-full bg-current"
                aria-hidden="true"
              />
            </button>
          </div>

          <Link
            href={infoRoutes.generators}
            onClick={() => closeMenu({ restoreFocus: false })}
            className={clsx(
              "relative mt-6 flex items-center justify-between rounded-2xl border px-4 py-3 no-underline outline-none transition focus-visible:ring-2 focus-visible:ring-[#ff9550]/60",
              isActive(infoRoutes.generators)
                ? "border-[#ff9550] bg-[#ff9550]/12 text-[#ffad73]"
                : "border-[#ff9550]/35 bg-[#120804] text-[#ffad73] hover:border-[#ff9550]/70 hover:bg-[#1d0d06]",
            )}
            aria-current={isActive(infoRoutes.generators) ? "page" : undefined}
          >
            <span>
              <span className="block text-sm font-black">All Generators</span>
              <span className="mt-0.5 block text-xs font-semibold text-white/45">
                Browse the full collection
              </span>
            </span>

            <span className="text-xl text-[#ff9550]" aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <div className="space-y-6">
            {mobileNavigationGroups.map((group) => (
              <div key={group.title}>
                <p className="mb-2 px-2 text-[11px] font-black uppercase tracking-[0.24em] text-[#ff9550]/80">
                  {group.title}
                </p>

                <div className="space-y-1.5">
                  {group.links.map((link) => {
                    const active = isActive(link.href);

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => closeMenu({ restoreFocus: false })}
                        aria-current={active ? "page" : undefined}
                        className={clsx(
                          "group flex items-center justify-between rounded-2xl border px-4 py-3 no-underline outline-none transition focus-visible:ring-2 focus-visible:ring-[#ff9550]/60",
                          active
                            ? "border-[#ff9550] bg-[#ff9550]/12 text-[#ffad73]"
                            : "border-transparent bg-white/[0.035] text-white hover:border-white/10 hover:bg-white/[0.07]",
                        )}
                      >
                        <span className="text-[15px] font-bold leading-none">
                          {link.name}
                        </span>

                        <span
                          className={clsx(
                            "text-lg transition group-hover:translate-x-0.5",
                            active ? "text-[#ff9550]" : "text-[#ff9550]/80",
                          )}
                          aria-hidden="true"
                        >
                          →
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 px-5 py-4">
          <div className="mb-4 flex flex-wrap gap-2">
            {mobileFooterLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => closeMenu({ restoreFocus: false })}
                className={clsx(
                  "rounded-full border px-3 py-1.5 text-xs font-bold no-underline outline-none transition focus-visible:ring-2 focus-visible:ring-[#ff9550]/60",
                  isActive(link.href)
                    ? "border-[#ff9550] bg-[#ff9550]/12 text-[#ffad73]"
                    : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white",
                )}
                aria-current={isActive(link.href) ? "page" : undefined}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-white/45">
            Made for quick decisions, creative prompts, test data, and random
            discovery.
          </p>
        </div>
      </aside>

      <div className="hidden items-center gap-1 font-bold xl:flex">
        {desktopNavigationLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={clsx(
              "navbar-item relative rounded-full px-4 py-2 text-base no-underline outline-none transition hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[#ff9550]/60",
              {
                active: pathname === link.href,
              },
            )}
            aria-current={pathname === link.href ? "page" : undefined}
          >
            {link.name}
          </Link>
        ))}

        <Link
          href={infoRoutes.generators}
          className={clsx(
            "ml-3 inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-black no-underline outline-none transition focus-visible:ring-2 focus-visible:ring-[#ff9550]/60",
            pathname === infoRoutes.generators
              ? "border-[#ff9550] bg-[#ff9550]/12 text-[#ffad73] hover:bg-[#ff9550]/16"
              : "border-[#ff9550]/55 bg-transparent text-[#ffad73] hover:border-[#ff9550]/85 hover:bg-[#ff9550]/10 hover:text-[#ffc096]",
          )}
          aria-current={pathname === infoRoutes.generators ? "page" : undefined}
        >
          <span>All Generators</span>
          <span
            className="text-base leading-none text-[#ff9550]"
            aria-hidden="true"
          >
            →
          </span>
        </Link>
      </div>
    </nav>
  );
}
