import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  Layers,
  Ruler,
  Sparkles,
  Trees,
} from "lucide-react";
import { getWorkById } from "@/lib/store";
import { WorkComparisonViewer } from "@/components/WorkComparisonViewer";
import { YouTubeIcon } from "@/components/SocialIcons";

export const dynamic = "force-dynamic";

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const work = getWorkById(id);

  if (!work) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6">
      <div className="space-y-4">
        <Link
          href="/works"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E5C50] hover:text-[#2C221E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          시공 사례 목록으로 돌아가기
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#EFE8DD] px-3 py-1 text-xs font-bold text-[#8C6239]">
            {work.category}
          </span>
          {work.sourceProposalCode && (
            <span className="rounded-full bg-[#4A5D4E]/15 px-3 py-1 font-mono text-xs font-semibold text-[#4A5D4E]">
              프로젝트 {work.sourceProposalCode}
            </span>
          )}
          <span className="text-xs text-[#6E5C50]">
            게시일 {work.publishedAt}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold text-[#2C221E] sm:text-4xl">
          {work.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#5C4B40] sm:text-base">
          {work.summary}
        </p>
      </div>

      {/* 3D vs Finished Comparison */}
      <WorkComparisonViewer
        title={work.title}
        render3dUrl={work.render3dUrl}
        finishedImageUrl={work.finishedImageUrl}
      />

      {/* Specs Grid */}
      <div className="grid grid-cols-1 gap-4 rounded-3xl border border-[#DDD3C5] bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5C50]">
            <Trees className="h-3.5 w-3.5 text-[#C68B59]" />
            사용 수종
          </div>
          <div className="text-sm font-bold text-[#2C221E]">
            {work.woodSpecies}
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5C50]">
            <Ruler className="h-3.5 w-3.5 text-[#C68B59]" />
            제작 치수
          </div>
          <div className="text-sm font-bold text-[#2C221E]">
            {work.dimensions}
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5C50]">
            <Calendar className="h-3.5 w-3.5 text-[#C68B59]" />
            작업 기간
          </div>
          <div className="text-sm font-bold text-[#2C221E]">
            {work.duration}
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5C50]">
            <Sparkles className="h-3.5 w-3.5 text-[#C68B59]" />
            마감 방식
          </div>
          <div className="text-sm font-bold text-[#2C221E]">{work.finish}</div>
        </div>
      </div>

      {/* Step-by-step Construction Timeline */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#2C221E]">
              <Layers className="h-5 w-5 text-[#4A5D4E]" />
              시공 순서 및 단계별 실사진 기록
            </h2>
            <p className="mt-1 text-xs text-[#6E5C50]">
              고객님께 실시간으로 공유했던 제작·시공 과정을 순서대로 담았습니다.
            </p>
          </div>
          {work.youtubeUrl && (
            <a
              href={work.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white px-4 py-2 text-xs font-bold text-[#2C221E] transition hover:border-[#C68B59]"
            >
              <YouTubeIcon className="h-4 w-4 text-red-600" />
              관련 작업 영상 보기
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        {work.steps.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DDD3C5] bg-white p-8 text-center text-sm text-[#6E5C50]">
            등록된 시공 단계 사진이 아직 없습니다.
          </div>
        ) : (
          <div className="space-y-5">
            {work.steps.map((step) => (
              <div
                key={step.id}
                className="grid grid-cols-1 overflow-hidden rounded-3xl border border-[#DDD3C5] bg-white md:grid-cols-12"
              >
                <div className="md:col-span-5">
                  <img
                    src={step.imageUrl}
                    alt={step.title}
                    className="h-56 w-full bg-[#F7F4EF] object-cover md:h-full"
                  />
                </div>
                <div className="flex flex-col justify-center space-y-2 p-6 md:col-span-7">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#4A5D4E] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F7F4EF]">
                      STEP {String(step.stepNumber).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-[#6E5C50]">{step.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#2C221E]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C4B40]">
                    {step.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#DDD3C5] bg-[#EFE8DD]/70 p-6 sm:flex-row">
        <div>
          <h3 className="text-base font-bold text-[#2C221E]">
            비슷한 스타일로 우리 집에 맞게 제작하고 싶으신가요?
          </h3>
          <p className="text-xs text-[#6E5C50]">
            공간 치수만 알려주시면 3D 렌더링과 함께 맞춤 견적서를 보내드립니다.
          </p>
        </div>
        <Link
          href="/quote"
          className="shrink-0 rounded-full bg-[#2C221E] px-5 py-2.5 text-xs font-bold text-[#F7F4EF] transition hover:bg-[#3F312B]"
        >
          이 작업 기준으로 견적 문의하기
        </Link>
      </div>
    </div>
  );
}
