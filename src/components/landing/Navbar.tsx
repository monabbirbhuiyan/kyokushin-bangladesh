"use client";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
type Props = {};

type NavLink = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href?: string;
  links?: NavLink[];
};

const leftNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    links: [
      { label: "About Us", href: "/about/about-us" },
      { label: "Mission & Vision", href: "/about/mission-and-vision" },
      { label: "Board of Advisors", href: "/about/board-of-advisors" },
      { label: "Executive Committee", href: "/about/executive-committee" },
    ],
  },
  {
    label: "Info",
    links: [
      { label: "Admission", href: "/info/admission" },
      { label: "Class Routine", href: "/info/class-routine" },
    ],
  },
  {
    label: "Events",
    links: [
      { label: "Tournaments", href: "/events/tournaments" },
      { label: "Belt Test", href: "/events/belt-test" },
      { label: "Camp", href: "/events/camp" },
    ],
  },
  { label: "Alumni", href: "/alumni" },
  { label: "Achievements", href: "/achievements" },
];

const rightNav: NavItem[] = [
  {
    label: "Profile",
    links: [
      { label: "Origin of Karate", href: "/profile/origin-of-karate" },
      { label: "Kyokushin Karate", href: "/profile/kyokushin-karate" },
      { label: "Sosai Mas Oyama", href: "/profile/sosai-mas-oyama" },
      { label: "Kancho Shokei Matsui", href: "/profile/kancho-shokei-matsui" },
      { label: "Shihan Monir Bhuiyan", href: "/profile/shihan-monir-bhuiyan" },
    ],
  },
  {
    label: "Branches",
    links: [
      { label: "Haluaghat Branch", href: "/branches/haluaghat-branch" },
      {
        label: "Mohakhali DOHS Branch",
        href: "/branches/mohakhali-dohs-branch",
      },
    ],
  },
  { label: "News", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const normalizePath = (path: string) =>
  path === "/" ? "/" : path.replace(/\/$/, "");

const isLinkActive = (pathname: string, href: string) => {
  const normalizedPath = normalizePath(pathname);
  const normalizedHref = normalizePath(href);
  return normalizedHref === "/"
    ? normalizedPath === "/"
    : normalizedPath === normalizedHref ||
        normalizedPath.startsWith(`${normalizedHref}/`);
};

const isItemActive = (pathname: string, item: NavItem) => {
  if (item.href) {
    return isLinkActive(pathname, item.href);
  }

  if (item.links) {
    return item.links.some((link) => isLinkActive(pathname, link.href));
  }

  return false;
};

const DesktopNavItem = ({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) => {
  const active = isItemActive(pathname, item);
  const [open, setOpen] = useState(false);

  // Close dropdown on navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (item.href) {
    return (
      <Link
        href={item.href}
        className={clsx(
          "text-[13px] font-semibold uppercase leading-5 text-zinc-200 transition-colors duration-300 hover:text-white xl:text-[14px]",
          active ? "text-rose-300" : "text-zinc-200",
        )}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={clsx(
          "text-[13px] font-semibold uppercase leading-5 text-zinc-200 transition-colors duration-300 hover:text-white xl:text-[14px]",
          active ? "text-rose-300" : "text-zinc-200",
        )}
      >
        {item.label}
      </button>

      <div className="absolute left-0 top-full z-50 min-w-56 pt-3">
        <div
          className={clsx(
            "rounded-2xl border border-white/10 bg-zinc-950/95 p-2 shadow-xl backdrop-blur transition-all duration-200",
            open
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-2 opacity-0",
          )}
        >
          {item.links?.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "block rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-300",
                isLinkActive(pathname, link.href)
                  ? "bg-white/10 text-rose-300"
                  : "text-zinc-200 hover:bg-white/5 hover:text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

const Navbar = (props: Props) => {
  const pathname = usePathname();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(
    null,
  );

  const mobileItems = useMemo(() => [...leftNav, ...rightNav], []);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 32);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMobileDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={clsx(
        "fixed left-0 top-0 z-50 h-20 w-full text-white transition-all duration-500",
        hasScrolled ? "bg-black/90 backdrop-blur" : "bg-black",
      )}
    >
      <div className="container mx-auto flex h-full items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
        <nav className="hidden min-w-0 items-center justify-end gap-1 lg:flex xl:gap-2">
          {leftNav.map((item, index) => (
            <div key={item.label} className="flex items-center gap-3 xl:gap-4">
              <DesktopNavItem item={item} pathname={pathname} />
              {index < leftNav.length - 1 ? (
                <span className="dot hidden 2xl:block" />
              ) : null}
            </div>
          ))}
        </nav>

        <Link href="/" className="z-10 shrink-0 lg:hidden">
          <Image
            src="/assets/kankubd.png"
            width={96}
            height={96}
            alt="Kyokushin Bangladesh"
            priority
            className="h-16 w-auto object-contain"
          />
        </Link>

        <Link href="/" className="z-10 hidden shrink-0 lg:block">
          <Image
            src="/assets/kankubd.png"
            width={128}
            height={128}
            alt="Kyokushin Bangladesh"
            priority
            className="h-16 w-auto object-contain"
          />
        </Link>

        <nav className="hidden min-w-0 items-center justify-start gap-1 lg:flex xl:gap-2">
          {rightNav.map((item, index) => (
            <div key={item.label} className="flex items-center gap-3 xl:gap-4">
              <DesktopNavItem item={item} pathname={pathname} />
              {index < rightNav.length - 1 ? (
                <span className="dot hidden 2xl:block" />
              ) : null}
            </div>
          ))}

          <div className="ml-1 flex items-center gap-2">
            <Link href="/students" className="p-0.75">
              <span className="relative block rounded-lg bg-linear-to-r from-rose-800 to-gray-200 p-px">
                <span className="block rounded-[6px] bg-black px-3 py-1.5 text-[13px] font-semibold uppercase leading-5 text-white transition duration-200 hover:bg-transparent hover:text-black xl:px-4">
                  Login
                </span>
              </span>
            </Link>
          </div>
        </nav>

        <button
          className="flex size-10 items-center justify-center rounded-full border-2 border-white/25 lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          type="button"
        >
          <Image
            src={`/assets/${mobileOpen ? "close" : "magic"}.svg`}
            height={24}
            width={24}
            alt="Menu icon"
            className="size-5 object-contain"
          />
        </button>
      </div>

      <div
        className={clsx(
          "lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          className={clsx(
            "fixed inset-0 top-20 overflow-y-auto bg-zinc-950/98 px-5 pb-12 pt-6 text-white transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
        >
          <div className="space-y-2">
            {mobileItems.map((item) => {
              const active = isItemActive(pathname, item);

              if (item.href) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={clsx(
                      "block rounded-xl px-4 py-3 text-left text-lg font-semibold uppercase transition-colors",
                      active
                        ? "bg-white/10 text-rose-300"
                        : "text-zinc-200 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }

              const expanded = openMobileDropdown === item.label;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMobileDropdown((prev) =>
                        prev === item.label ? null : item.label,
                      )
                    }
                    className={clsx(
                      "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-lg font-semibold uppercase transition-colors",
                      active
                        ? "bg-white/10 text-rose-300"
                        : "text-zinc-200 hover:bg-white/5 hover:text-white",
                    )}
                  >
                    {item.label}
                    <span
                      className={clsx(
                        "text-sm transition-transform duration-300",
                        expanded ? "rotate-180" : "rotate-0",
                      )}
                    >
                      v
                    </span>
                  </button>

                  <div
                    className={clsx(
                      "grid transition-all duration-300",
                      expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="space-y-1 px-3 pb-3">
                        {item.links?.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className={clsx(
                              "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                              isLinkActive(pathname, link.href)
                                ? "bg-white/10 text-rose-300"
                                : "text-zinc-200 hover:bg-white/5 hover:text-white",
                            )}
                          >
                            {link.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="mt-5 flex items-center gap-3">
              <Link href="/students" className="w-full p-0.75">
                <span className="relative block rounded-lg bg-linear-to-r from-rose-800 to-gray-200 p-px">
                  <span className="block rounded-[6px] bg-black px-5 py-2 text-center text-base font-bold uppercase text-white transition duration-200 hover:bg-transparent hover:text-black">
                    Login
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
