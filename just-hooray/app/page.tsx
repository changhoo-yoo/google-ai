import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  Camera,
  CheckCircle2,
  FileText,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { getPublishedWorks } from "@/lib/store";
import { BrandLogo } from "@/components/BrandLogo";
import { SOCIAL_LINKS } from "@/components/SiteHeader";
import { YouTubeIcon, InstagramIcon } from "@/components/SocialIcons";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const works = getPublishedWorks().slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#DDD3C5] bg-gradient-to-b from-[#F7F4EF] via-[#F7F4EF] to-[#EFE8DD]/60">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 md:py-20">
          <div className="space-y-6 md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDD3C5] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#4A5D4E]">
              <Sparkles className="h-3.5 w-3.5 text-[#C68B59]" />
              3D 설계부터 시공 과정 실사진까지 투명한 실내 목공
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.22] tracking-tight text-[#2C221E] sm:text-5xl">
              기분 좋은 나무의 쓰임,
              <br />
              <span className="text-[#B5743E]">밝고 친근하게</span> 짓습니다
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#5C4B40] sm:text-base">
              <strong>just hooray</strong>는 견적 단계에서{" "}
              <span className="font-semibold text-[#2C221E]">
                3D 렌더링 시안
              </span>
              을 먼저 보여드리고, 시공이 시작되면 단계별 실사진을 고객님께 바로
              공유합니다. 완성된 작업 과정은 다시 이곳 시공 사례에 차곡차곡
              담아갑니다.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#2C221E] px-6 py-3 text-sm font-bold text-[#F7F4EF] shadow-sm transition hover:bg-[#3F312B]"
              >
                무료 견적 문의하기
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/works"
                className="inline-flex items-center gap-2 rounded-full border border-[#2C221E]/25 bg-white px-5 py-3 text-sm font-semibold text-[#2C221E] transition hover:border-[#2C221E]"
              >
                3D → 시공 사례 보기
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#6E5C50]">
              <span className="font-semibold text-[#2C221E]">
                작업 영상 &amp; 일상:
              </span>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-medium text-[#2C221E] ring-1 ring-[#DDD3C5] transition hover:ring-[#C68B59]"
              >
                <YouTubeIcon className="h-3.5 w-3.5 text-red-600" />
                YouTube &apos;just hooray&apos;
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 font-medium text-[#2C221E] ring-1 ring-[#DDD3C5] transition hover:ring-[#C68B59]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#C68B59]" />
                Instagram &apos;just hooray&apos;
              </a>
            </div>
          </div>

          {/* Right Hero Visual Card */}
          <div className="md:col-span-5">
            <div className="rounded-3xl border border-[#DDD3C5] bg-white p-5 shadow-md">
              <div className="mb-3 flex items-center justify-between">
                <BrandLogo size="sm" />
                <span className="rounded-full bg-[#EFE8DD] px-2.5 py-1 text-[11px] font-bold text-[#4A5D4E]">
                  3D 시안 → 실제 완성
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="overflow-hidden rounded-2xl border border-[#DDD3C5] bg-[#F7F4EF]">
                  <img
                    src="/samples/shelf-3d.svg"
                    alt="3D 렌더링 시안"
                    className="h-36 w-full object-cover"
                  />
                  <div className="px-2.5 py-1.5 text-[11px] font-semibold text-[#5C4B40]">
                    1. 3D 설계 시안
                  </div>
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#DDD3C5] bg-[#F7F4EF]">
                  <img
                    src="/samples/shelf-done.svg"
                    alt="실제 시공 완료"
                    className="h-36 w-full object-cover"
                  />
                  <div className="px-2.5 py-1.5 text-[11px] font-semibold text-[#2C221E]">
                    2. 현장 시공 완료
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#F7F4EF] px-3.5 py-2.5 text-xs">
                <div>
                  <div className="font-bold text-[#2C221E]">
                    성수동 화이트오크 월선반
                  </div>
                  <div className="text-[11px] text-[#6E5C50]">
                    시공 단계 3건 실사진 기록 포함
                  </div>
                </div>
                <Link
                  href="/works/work-oak-shelf"
                  className="rounded-full bg-[#C68B59] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#A86C3A]"
                >
                  과정 보기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Step Transparent Workflow */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-wider text-[#B5743E] uppercase">
              HOW WE WORK
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#2C221E] sm:text-3xl">
              견적부터 시공 사례까지, 한 흐름으로 연결됩니다
            </h2>
          </div>
          <Link
            href="/proposal/JH-2026-01"
            className="text-xs font-bold text-[#4A5D4E] underline underline-offset-4 hover:text-[#2C221E]"
          >
            고객용 3D 견적·공정 링크 예시 보기 →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "01",
              icon: FileText,
              title: "맞춤 견적 문의",
              desc: "원하시는 가구·공간 크기와 참고 이미지를 남겨주시면 빠르게 확인합니다.",
            },
            {
              step: "02",
              icon: Box,
              title: "3D 시안 & 견적서 발송",
              desc: "직접 그린 3D 렌더링 이미지와 상세 견적서를 전용 링크·PDF로 보내드립니다.",
            },
            {
              step: "03",
              icon: Camera,
              title: "시공 단계 실사진 공유",
              desc: "재단, 가조립, 현장 설치 단계마다 실사진을 찍어 고객 링크에 바로 올립니다.",
            },
            {
              step: "04",
              icon: CheckCircle2,
              title: "완성 & 시공 사례 기록",
              desc: "마무리된 시공 순서와 결과물은 홈페이지 시공 사례로 정리해 누구나 볼 수 있습니다.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-[#DDD3C5] bg-white p-5 transition hover:border-[#C68B59]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-[#EFE8DD] px-2.5 py-1 font-mono text-xs font-bold text-[#8C6239]">
                      STEP {item.step}
                    </span>
                    <Icon className="h-5 w-5 text-[#4A5D4E]" />
                  </div>
                  <h3 className="text-base font-bold text-[#2C221E]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6E5C50]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Works */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold tracking-wider text-[#B5743E] uppercase">
              PORTFOLIO · 3D TO REALITY
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#2C221E] sm:text-3xl">
              최근 시공 사례 &amp; 작업 과정
            </h2>
          </div>
          <Link
            href="/works"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white px-4 py-2 text-xs font-bold text-[#2C221E] transition hover:border-[#C68B59]"
          >
            전체 사례 보기
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {works.map((work) => (
            <Link
              key={work.id}
              href={`/works/${work.id}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#DDD3C5] bg-white transition hover:-translate-y-0.5 hover:border-[#C68B59] hover:shadow-md"
            >
              <div className="relative grid grid-cols-2 border-b border-[#DDD3C5] bg-[#F7F4EF]">
                <img
                  src={work.render3dUrl}
                  alt={`${work.title} 3D 설계`}
                  className="h-44 w-full border-r border-[#DDD3C5] object-cover"
                />
                <img
                  src={work.finishedImageUrl}
                  alt={`${work.title} 완성`}
                  className="h-44 w-full object-cover"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-[#2C221E]/85 px-2.5 py-0.5 text-[10px] font-bold text-[#F7F4EF]">
                  3D 시안
                </span>
                <span className="absolute right-2.5 top-2.5 rounded-full bg-[#4A5D4E]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#F7F4EF]">
                  시공 {work.steps.length}단계
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-[#EFE8DD] px-2.5 py-0.5 font-semibold text-[#8C6239]">
                      {work.category}
                    </span>
                    {work.youtubeUrl && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6E5C50]">
                        <PlayCircle className="h-3.5 w-3.5 text-red-600" />
                        영상 포함
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-[#2C221E] group-hover:text-[#A86C3A]">
                    {work.title}
                  </h3>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#6E5C50]">
                    {work.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#EFE8DD] pt-3 text-xs text-[#6E5C50]">
                  <span className="truncate">{work.woodSpecies}</span>
                  <span className="shrink-0 font-bold text-[#2C221E]">
                    과정 보기 →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Calm Story & Journey Banner */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#DDD3C5] bg-[#EFE8DD]/75 p-7 sm:p-10 md:grid-cols-12">
          <div className="space-y-3 md:col-span-8">
            <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold text-[#4A5D4E]">
              OUR STORY · 한국 공방에서 호주 현장까지
            </span>
            <h2 className="text-xl font-extrabold text-[#2C221E] sm:text-2xl">
              지금 배우고 만든 결과물부터, 3월 호주에서의 새로운 현장까지
            </h2>
            <p className="text-sm leading-relaxed text-[#5C4B40]">
              현재 실내 목공을 배우며 쌓아 올린 연습 작업물과 맞춤 제작
              경험을 하나씩 기록하고 있습니다. 다가오는 3월 호주 워킹홀리데이
              이후의 현장 작업도 거창한 수식 없이 담백하게 이어갈 예정입니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Link
              href="/story"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-[#2C221E] ring-1 ring-[#DDD3C5] transition hover:ring-[#2C221E]"
            >
              브랜드 이야기 보기
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. SNS & Bottom Quote CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl bg-[#2C221E] px-6 py-12 text-center text-[#F7F4EF] sm:px-10">
          <div className="mx-auto max-w-2xl space-y-4">
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              작은 선반부터 공간 맞춤 목공까지, 편하게 물어보세요
            </h2>
            <p className="text-sm text-[#E6D9C9]">
              원하시는 공간 사진이나 대략적인 치수만 보내주셔도 3D 렌더링과
              함께 알기 쉬운 견적서를 보내드립니다.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#C68B59] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#B5743E]"
              >
                견적 문의 작성하기
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-full border border-[#F7F4EF]/30 px-5 py-3 text-sm font-semibold text-[#F7F4EF] transition hover:bg-white/10"
              >
                사장님 작업실 (/admin)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
