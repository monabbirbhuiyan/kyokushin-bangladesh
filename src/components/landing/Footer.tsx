import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";

const quickLinks = [
  { label: "About Us", href: "/about/about-us" },
  { label: "Admission", href: "/info/admission" },
  { label: "Class Routine", href: "/info/class-routine" },
  { label: "Branches", href: "/branches/haluaghat-branch" },
  { label: "Contact", href: "/contact" },
];

const globalLinks = [
  {
    label: "IKO Kyokushinkaikan",
    href: "http://www.kyokushinkaikan.org/en/",
  },
  {
    label: "IKO Kyokushinkaikan Facebook",
    href: "https://www.facebook.com/I.K.O.Kyokushinkaikan",
  },
  {
    label: "Kyokushin Bangladesh HQ YouTube",
    href: "https://www.youtube.com/@KyokushinBangladeshHQ",
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-zinc-800 bg-footerImg bg-cover bg-center pt-8">
      <div className="container mx-auto grid w-full grid-cols-1 gap-10 py-6 md:grid-cols-5 md:py-10">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-rose-600">Socials</h2>
          <div className="flex gap-x-3 pt-5">
            <Link
              href="https://www.facebook.com/profile.php?id=100064361185561"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Facebook"
            >
              <FaFacebook className="text-rose-600 text-3xl transition-colors hover:text-rose-400" />
            </Link>
            <Link
              href="https://www.youtube.com/@KyokushinBangladeshHQ"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="YouTube"
            >
              <FaYoutube className="text-rose-600 text-3xl transition-colors hover:text-rose-400" />
            </Link>
            <Link
              href="https://www.instagram.com/"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Instagram"
            >
              <FaInstagram className="text-rose-600 text-3xl transition-colors hover:text-rose-400" />
            </Link>
            <Link
              href="https://www.tiktok.com/"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="TikTok"
            >
              <FaTiktok className="text-rose-600 text-3xl transition-colors hover:text-rose-400" />
            </Link>
          </div>

          <div className="mt-6 space-y-2 text-sm text-white/90">
            <p>1, Lake Circus, Kalabagan, Dhaka-1205</p>
            <p>+880 1819-276779 / +880 1630 277052</p>
            <p>kyokushinent@yahoo.com</p>
          </div>
        </div>

        <div className="flex w-full items-center justify-center md:col-span-1">
          <Image
            src="/assets/kankubd.png"
            alt="Kanku"
            width={140}
            height={140}
            className="mx-auto"
          />
        </div>

        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold text-rose-600">Quick Links</h2>
          <div className="flex flex-col gap-y-3 pt-5">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white transition-colors hover:text-rose-500"
              >
                - {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-1">
          <h2 className="text-2xl font-bold text-rose-600">Global Links</h2>
          <div className="flex flex-col gap-y-3 pt-5">
            {globalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                rel="noopener noreferrer"
                target="_blank"
                className="text-white transition-colors hover:text-rose-500"
              >
                - {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex h-22 w-full flex-col items-center justify-center border-t border-white/15 px-4 text-center">
        <div className="text-md text-white">
          Copyright © 2026 Kyokushin Bangladesh
        </div>

        <div className="text-md text-white">
          Developed by{" "}
          <Link
            href="https://monabbir.vercel.app/"
            rel="noopener noreferrer"
            target="_blank"
            className="base-bold cursor-pointer"
          >
            Monabbir Bhuiyan
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
