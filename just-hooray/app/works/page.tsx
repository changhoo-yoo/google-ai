import React from "react";
import Link from "next/link";
import { getPublishedWorks } from "@/lib/store";
import { WorksGallery } from "@/components/WorksGallery";

export const dynamic = "force-dynamic";

export default function WorksPage() {
  const works = getPublishedWorks();

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#DDD3C5] pb-8 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <span className="text-xs font-bold tracking-wider text-[#B5743E] uppercase">
            WORKS &amp; PROCESS
          </span>
          <h1 className="text-3xl font-extrabold text-[#2C221E]">
            3D 설계부터 시공 순서까지 담은 시공 사례
          </h1>
          <p className="max-w-2xl text-sm text-[#6E5C50]">
            견적 시 제안한 3D 렌더링 시안을 기준으로 실제 공방 가공과 현장
            설치가 어떤 순서로 진행되었는지 실사진과 영상으로 확인하실 수
            있습니다.
          </p>
        </div>

        <Link
          href="/quote"
          className="shrink-0 rounded-full bg-[#2C221E] px-5 py-2.5 text-xs font-bold text-[#F7F4EF] transition hover:bg-[#3F312B]"
        >
          내 공간 견적 문의하기
        </Link>
      </div>

      <WorksGallery works={works} />
    </div>
  );
}
