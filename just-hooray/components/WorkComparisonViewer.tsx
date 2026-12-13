"use client";

import React, { useState } from "react";

interface WorkComparisonViewerProps {
  title: string;
  render3dUrl: string;
  finishedImageUrl: string;
}

export function WorkComparisonViewer({
  title,
  render3dUrl,
  finishedImageUrl,
}: WorkComparisonViewerProps) {
  const [mode, setMode] = useState<"split" | "3d" | "done">("split");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#4A5D4E]">
          3D 설계 시안 vs 실제 완성 비교
        </span>
        <div className="inline-flex rounded-full border border-[#DDD3C5] bg-white p-1 text-xs">
          {[
            { id: "split", label: "나란히 비교" },
            { id: "3d", label: "3D 시안만 보기" },
            { id: "done", label: "완성 사진만 보기" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id as "split" | "3d" | "done")}
              className={`rounded-full px-3 py-1 font-semibold transition ${
                mode === tab.id
                  ? "bg-[#2C221E] text-[#F7F4EF]"
                  : "text-[#6E5C50] hover:text-[#2C221E]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {mode === "split" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-[#DDD3C5] bg-white">
            <img
              src={render3dUrl}
              alt={`${title} 3D 렌더링 시안`}
              className="h-72 w-full bg-[#F7F4EF] object-cover sm:h-80"
            />
            <div className="flex items-center justify-between border-t border-[#DDD3C5] px-4 py-2.5 text-xs">
              <span className="font-bold text-[#2C221E]">
                ① 초기 3D 렌더링 시안
              </span>
              <span className="text-[#6E5C50]">견적 단계 설계안</span>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-[#DDD3C5] bg-white">
            <img
              src={finishedImageUrl}
              alt={`${title} 완성 결과`}
              className="h-72 w-full bg-[#F7F4EF] object-cover sm:h-80"
            />
            <div className="flex items-center justify-between border-t border-[#DDD3C5] px-4 py-2.5 text-xs">
              <span className="font-bold text-[#4A5D4E]">
                ② 실제 시공 완성 결과
              </span>
              <span className="text-[#6E5C50]">최종 마감 완료</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-[#DDD3C5] bg-white">
          <img
            src={mode === "3d" ? render3dUrl : finishedImageUrl}
            alt={title}
            className="h-80 w-full bg-[#F7F4EF] object-contain sm:h-[440px]"
          />
          <div className="border-t border-[#DDD3C5] px-4 py-2.5 text-xs font-bold text-[#2C221E]">
            {mode === "3d" ? "① 초기 3D 렌더링 시안" : "② 실제 시공 완성 결과"}
          </div>
        </div>
      )}
    </div>
  );
}
