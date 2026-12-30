"use client";

import { useState } from "react";
import Link from "next/link";
import { site, nav, LOGO, IMG_SIZE } from "@/lib/site";
import { InstagramBadge, FacebookBadge } from "@/components/SocialIcons";

const linkClass =
  "inline-flex shrink-0 items-center whitespace-nowrap rounded-sm px-2 py-1.5 text-center font-sans text-[12px] font-medium uppercase tracking-[0.08em] text-white/85 transition-all duration-200 hover:bg-black/20 hover:text-white hover:shadow-[0_8px_22px_rgba(0,0,0,0.45)] xl:px-2.5 xl:text-[13px] xl:tracking-[0.1em]";

const joinClass =
  `${linkClass} w-full justify-center border border-white/35 px-3 hover:border-white/70`;

type NavItem = (typeof nav)[number];

function NavLink({
  item,
  onNavigate,
  className = linkClass,
}: {
  item: NavItem;
  onNavigate?: () => void;
  className?: string;
}) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={className}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onNavigate} className={className}>
      {item.label}
    </Link>
  );
}

const SIDE_HREFS = new Set(["/careers", "/newsletter"]);
const mainNav = nav.filter((item) => !SIDE_HREFS.has(item.href));
const sideNav = nav.filter((item) => SIDE_HREFS.has(item.href));

function SocialLinks({ size = "h-9 w-9" }: { size?: string }) {
  return (
    <>
      <a
        href={site.social.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="transition-opacity hover:opacity-90"
      >
        <InstagramBadge className={size} />
      </a>
      <a
        href={site.social.facebook}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="transition-opacity hover:opacity-90"
      >
        <FacebookBadge className={size} />
      </a>
    </>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-brass shadow-sm">
      {/* desktop */}
      <div className="mx-auto hidden max-w-[1240px] px-6 md:px-8 lg:block">
        {/* top zone: centered logo, social icons pinned right */}
        <div className="relative flex items-center justify-center pt-4 pb-3">
          <Link href="/" aria-label="Olde Dominion Tavern — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO.white}
              alt="Olde Dominion Tavern"
              width={IMG_SIZE[LOGO.white]?.width}
              height={IMG_SIZE[LOGO.white]?.height}
              className="w-[280px] max-w-full"
            />
          </Link>
          <div className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-3">
            <SocialLinks />
          </div>
        </div>

        {/* bottom zone: main links in one row, join links stacked on the right */}
        <nav className="flex items-center justify-between gap-6 pb-4">
          <div className="flex min-w-0 flex-1 flex-nowrap items-center justify-start gap-x-1 xl:gap-x-3">
            {mainNav.map((item) => (
              <NavLink key={item.label} item={item} />
            ))}
          </div>
          <div className="flex shrink-0 translate-x-6 flex-col items-stretch gap-1">
            {sideNav.map((item) => (
              <NavLink key={item.label} item={item} className={joinClass} />
            ))}
          </div>
        </nav>
      </div>

      {/* mobile bar */}
      <div className="flex items-center justify-between px-6 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-white"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <svg
            viewBox="0 0 24 24"
            width="26"
            height="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <line x1="3" y1="7" x2="21" y2="7" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="17" x2="21" y2="17" />
          </svg>
        </button>

        <Link href="/" aria-label="Olde Dominion Tavern — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO.white}
            alt="Olde Dominion Tavern"
            width={IMG_SIZE[LOGO.white]?.width}
            height={IMG_SIZE[LOGO.white]?.height}
            className="w-[170px]"
          />
        </Link>

        <div className="flex items-center gap-2">
          <SocialLinks size="h-7 w-7" />
        </div>
      </div>

      {/* mobile menu overlay */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-brass lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO.white}
              alt="Olde Dominion Tavern"
              width={IMG_SIZE[LOGO.white]?.width}
              height={IMG_SIZE[LOGO.white]?.height}
              className="w-[170px]"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-white"
              aria-label="Close menu"
            >
              <svg
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <line x1="5" y1="5" x2="19" y2="19" />
                <line x1="19" y1="5" x2="5" y2="19" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
            <div className="flex flex-col">
              {nav.map((n) =>
                n.external ? (
                  <a
                    key={n.label}
                    href={n.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="border-b border-white/15 py-4 font-display text-[24px] text-white"
                  >
                    {n.label}
                  </a>
                ) : (
                  <Link
                    key={n.label}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-white/15 py-4 font-display text-[24px] text-white"
                  >
                    {n.label}
                  </Link>
                ),
              )}
            </div>

            <div className="mt-8 flex items-center gap-4">
              <SocialLinks size="h-10 w-10" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
