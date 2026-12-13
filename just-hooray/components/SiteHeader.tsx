"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Wrench } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { YouTubeIcon, InstagramIcon } from "./SocialIcons";

export const SOCIAL_LINKS = {
  youtube: "https://www.youtube.com/results?search_query=just+hooray",
  instagram: "https://www.instagram.com/explore/search/keyword/?q=just%20hooray",
};

const NAV_ITEMS = [
  { href: "/works", label: "시공 사례" },
  { href: "/story", label: "스토리" },
  { href: "/quote", label: "견적 문의" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#DDD3C5] bg-[#F7F4EF]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <BrandLogo size="md" showSubtitle />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#A86C3A]"
                    : "text-[#2C221E]/80 hover:text-[#2C221E]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <a
            href={SOCIAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="just hooray YouTube"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#2C221E] transition hover:border-[#C68B59] hover:bg-white"
          >
            <YouTubeIcon className="h-3.5 w-3.5 text-red-600" />
            YouTube
          </a>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="just hooray Instagram"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#2C221E] transition hover:border-[#C68B59] hover:bg-white"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#C68B59]" />
            Instagram
          </a>
          <Link
            href="/admin"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              pathname.startsWith("/admin")
                ? "border-[#4A5D4E] bg-[#4A5D4E] text-[#F7F4EF]"
                : "border-[#DDD3C5] bg-[#EFE8DD] text-[#2C221E] hover:border-[#2C221E]"
            }`}
          >
            <Wrench className="h-3.5 w-3.5" />
            작업실
          </Link>
          <Link
            href="/quote"
            className="rounded-full bg-[#2C221E] px-4 py-2 text-xs font-bold text-[#F7F4EF] transition hover:bg-[#3F312B]"
          >
            무료 견적 받기
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-[#DDD3C5] bg-white/80 p-2 text-[#2C221E] md:hidden"
          aria-label="메뉴 열기"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#DDD3C5] bg-[#F7F4EF] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[#2C221E] hover:bg-[#EFE8DD]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="rounded-xl bg-[#EFE8DD] px-3 py-2 text-sm font-semibold text-[#2C221E]"
            >
              작업실 (/admin)
            </Link>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white px-3 py-1.5 text-xs font-semibold"
              >
                <YouTubeIcon className="h-3.5 w-3.5 text-red-600" />
                YouTube
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white px-3 py-1.5 text-xs font-semibold"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#C68B59]" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
