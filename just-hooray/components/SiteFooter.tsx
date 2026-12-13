import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { SOCIAL_LINKS } from "./SiteHeader";
import { YouTubeIcon, InstagramIcon } from "./SocialIcons";

export function SiteFooter() {
  return (
    <footer className="no-print border-t border-[#DDD3C5] bg-[#EFE8DD]/70">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-2">
            <BrandLogo size="sm" showSubtitle />
            <p className="max-w-md text-xs leading-relaxed text-[#6E5C50]">
              3D 렌더링 설계로 미리 확인하고, 시공 단계 실사진으로 과정을
              투명하게 나누는 밝고 친근한 실내 목공 팀입니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white px-3.5 py-2 text-xs font-semibold text-[#2C221E] transition hover:border-[#C68B59]"
            >
              <YouTubeIcon className="h-4 w-4 text-red-600" />
              YouTube · just hooray
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white px-3.5 py-2 text-xs font-semibold text-[#2C221E] transition hover:border-[#C68B59]"
            >
              <InstagramIcon className="h-4 w-4 text-[#C68B59]" />
              Instagram · just hooray
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#DDD3C5] pt-6 text-xs text-[#6E5C50] sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} just hooray. All rights reserved.</div>
          <div className="flex flex-wrap gap-4">
            <Link href="/works" className="hover:text-[#2C221E]">
              시공 사례
            </Link>
            <Link href="/story" className="hover:text-[#2C221E]">
              스토리
            </Link>
            <Link href="/quote" className="hover:text-[#2C221E]">
              견적 문의
            </Link>
            <Link href="/proposal/JH-2026-01" className="hover:text-[#2C221E]">
              고객 견적서 샘플
            </Link>
            <Link href="/admin" className="font-semibold hover:text-[#2C221E]">
              관리자 작업실
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
