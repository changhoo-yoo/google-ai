"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PlayCircle, Layers } from "lucide-react";
import { WORK_CATEGORIES, type WorkItem } from "@/lib/types";

export function WorksGallery({ works }: { works: WorkItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("전체");

  const filtered =
    selectedCategory === "전체"
      ? works
      : works.filter((w) => w.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {["전체", ...WORK_CATEGORIES].map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                active
                  ? "bg-[#2C221E] text-[#F7F4EF]"
                  : "border border-[#DDD3C5] bg-white text-[#5C4B40] hover:border-[#C68B59]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#DDD3C5] bg-white/60 p-12 text-center text-sm text-[#6E5C50]">
          해당 카테고리에 등록된 시공 사례가 아직 없습니다. 작업실(/admin)에서
          새로 추가해 보세요!
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((work) => (
            <Link
              key={work.id}
              href={`/works/${work.id}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#DDD3C5] bg-white transition hover:-translate-y-0.5 hover:border-[#C68B59] hover:shadow-md"
            >
              <div className="relative grid grid-cols-2 border-b border-[#DDD3C5] bg-[#F7F4EF]">
                <img
                  src={work.render3dUrl}
                  alt={`${work.title} 3D 시안`}
                  className="h-44 w-full border-r border-[#DDD3C5] object-cover"
                />
                <img
                  src={work.finishedImageUrl}
                  alt={`${work.title} 완성 사진`}
                  className="h-44 w-full object-cover"
                />
                <span className="absolute left-2.5 top-2.5 rounded-full bg-[#2C221E]/85 px-2.5 py-0.5 text-[10px] font-bold text-[#F7F4EF]">
                  3D 시안
                </span>
                <span className="absolute right-2.5 top-2.5 rounded-full bg-[#4A5D4E]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#F7F4EF]">
                  완성 결과
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-4 p-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-[#EFE8DD] px-2.5 py-0.5 font-semibold text-[#8C6239]">
                      {work.category}
                    </span>
                    <div className="flex items-center gap-2 text-[11px] text-[#6E5C50]">
                      <span className="inline-flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5 text-[#4A5D4E]" />
                        {work.steps.length}단계
                      </span>
                      {work.youtubeUrl && (
                        <span className="inline-flex items-center gap-1">
                          <PlayCircle className="h-3.5 w-3.5 text-red-600" />
                          영상
                        </span>
                      )}
                    </div>
                  </div>
                  <h2 className="text-base font-bold text-[#2C221E] group-hover:text-[#A86C3A]">
                    {work.title}
                  </h2>
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#6E5C50]">
                    {work.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[#EFE8DD] pt-3 text-xs text-[#6E5C50]">
                  <span className="truncate">{work.dimensions}</span>
                  <span className="shrink-0 font-bold text-[#2C221E]">
                    자세히 →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
