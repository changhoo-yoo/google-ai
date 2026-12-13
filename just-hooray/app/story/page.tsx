import React from "react";
import Link from "next/link";
import { ArrowRight, Compass, Hammer } from "lucide-react";
import { SOCIAL_LINKS } from "@/components/SiteHeader";
import { YouTubeIcon, InstagramIcon } from "@/components/SocialIcons";

export default function StoryPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6">
      <div className="space-y-4 border-b border-[#DDD3C5] pb-8">
        <span className="text-xs font-bold tracking-wider text-[#B5743E] uppercase">
          ABOUT JUST HOORAY
        </span>
        <h1 className="text-3xl font-extrabold text-[#2C221E] sm:text-4xl">
          과장 없이 담백하게, 나무와 공간을 잇는 기록
        </h1>
        <p className="text-sm leading-relaxed text-[#5C4B40] sm:text-base">
          just hooray는 거창한 수식보다 직접 깎고 맞추며 배운 경험을 솔직하게
          보여드리는 실내 목공 팀입니다. 고객분이 불안하지 않도록 3D 설계부터
          시공 중간 과정까지 전부 기록해 나누는 것을 가장 중요하게 생각합니다.
        </p>
      </div>

      {/* Journey Timeline */}
      <div className="space-y-5">
        <h2 className="text-xl font-extrabold text-[#2C221E]">
          지금 걸어가고 있는 여정
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-[#DDD3C5] bg-white p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#EFE8DD] px-3 py-1 text-xs font-bold text-[#8C6239]">
                현재 · 한국 목공 학습 &amp; 제작
              </span>
              <Hammer className="h-5 w-5 text-[#C68B59]" />
            </div>
            <h3 className="text-lg font-bold text-[#2C221E]">
              기본기를 다지는 실내 목공의 시간
            </h3>
            <p className="text-sm leading-relaxed text-[#5C4B40]">
              목공 학원에서 수공구 사용법부터 전통 장부맞춤, 판재 재단, 3D 도면
              설계까지 하나씩 손에 익히며 연습 작업물과 소규모 맞춤 가구들을
              만들어 기록하고 있습니다.
            </p>
          </div>

          <div className="rounded-3xl border border-[#DDD3C5] bg-white p-6 space-y-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#4A5D4E]/15 px-3 py-1 text-xs font-bold text-[#4A5D4E]">
                다가오는 3월 · 호주 워킹홀리데이
              </span>
              <Compass className="h-5 w-5 text-[#4A5D4E]" />
            </div>
            <h3 className="text-lg font-bold text-[#2C221E]">
              더 넓은 현장을 경험하러 떠나는 준비
            </h3>
            <p className="text-sm leading-relaxed text-[#5C4B40]">
              3월에는 호주 워킹홀리데이로 건너가 현지 목공·인테리어 현장을
              경험해 볼 계획입니다. 새로운 환경에서 배우고 시공하는 모습 역시
              시공 사례와 유튜브·인스타그램을 통해 차분히 기록할 예정입니다.
            </p>
          </div>
        </div>
      </div>

      {/* SNS Links */}
      <div className="rounded-3xl border border-[#DDD3C5] bg-[#EFE8DD]/70 p-6 sm:p-8 space-y-4">
        <h2 className="text-lg font-bold text-[#2C221E]">
          작업 영상과 일상은 SNS에서도 보실 수 있습니다
        </h2>
        <p className="text-sm text-[#5C4B40]">
          유튜브와 인스타그램에서 <strong>just hooray</strong>를 검색하시면
          작업 과정과 짧은 브이로그를 함께 보실 수 있습니다.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={SOCIAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#2C221E] ring-1 ring-[#DDD3C5] transition hover:ring-[#C68B59]"
          >
            <YouTubeIcon className="h-4 w-4 text-red-600" />
            YouTube · just hooray
          </a>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#2C221E] ring-1 ring-[#DDD3C5] transition hover:ring-[#C68B59]"
          >
            <InstagramIcon className="h-4 w-4 text-[#C68B59]" />
            Instagram · just hooray
          </a>
          <Link
            href="/works"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2C221E] px-5 py-2.5 text-xs font-bold text-[#F7F4EF] transition hover:bg-[#3F312B]"
          >
            시공 사례 보러 가기
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
