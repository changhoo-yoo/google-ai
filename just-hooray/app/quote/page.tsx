"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Upload, ArrowRight } from "lucide-react";
import { WORK_CATEGORIES, type WorkCategory } from "@/lib/types";

export default function QuotePage() {
  const [customerName, setCustomerName] = useState("");
  const [contact, setContact] = useState("");
  const [region, setRegion] = useState("");
  const [category, setCategory] = useState<WorkCategory>("실내 목공");
  const [projectTitle, setProjectTitle] = useState("");
  const [dimensionsNote, setDimensionsNote] = useState("");
  const [budgetNote, setBudgetNote] = useState("");
  const [desiredSchedule, setDesiredSchedule] = useState("");
  const [requestDetails, setRequestDetails] = useState("");
  const [referenceImageUrl, setReferenceImageUrl] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdCode, setCreatedCode] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setError("이미지는 4MB 이하 파일로 올려주세요.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setReferenceImageUrl(reader.result);
        setError("");
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          contact,
          region,
          category,
          projectTitle,
          dimensionsNote,
          budgetNote,
          desiredSchedule,
          requestDetails,
          referenceImageUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "견적 요청 접수에 실패했습니다.");
      }
      setCreatedCode(data.quote.code);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "잠시 후 다시 시도해 주세요."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (createdCode) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-[#DDD3C5] bg-white p-8 text-center space-y-5 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4A5D4E]/15 text-[#4A5D4E]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="space-y-2">
            <span className="rounded-full bg-[#EFE8DD] px-3 py-1 font-mono text-xs font-bold text-[#8C6239]">
              접수번호 {createdCode}
            </span>
            <h1 className="text-2xl font-extrabold text-[#2C221E]">
              견적 문의가 정상적으로 접수되었습니다!
            </h1>
            <p className="text-sm leading-relaxed text-[#5C4B40]">
              남겨주신 내용을 바탕으로 <strong>3D 렌더링 시안과 견적서</strong>
              를 작성한 뒤 안내드리겠습니다. 아래 전용 페이지에서도 진행
              상태를 바로 확인하실 수 있습니다.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href={`/proposal/${createdCode}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#2C221E] px-5 py-3 text-xs font-bold text-[#F7F4EF] transition hover:bg-[#3F312B]"
            >
              내 견적·시공 현황 페이지 보기
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-full border border-[#DDD3C5] bg-[#F7F4EF] px-5 py-3 text-xs font-bold text-[#2C221E]"
            >
              작업실(/admin)에서 확인하기
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6">
      <div className="space-y-2 border-b border-[#DDD3C5] pb-6">
        <span className="text-xs font-bold tracking-wider text-[#B5743E] uppercase">
          REQUEST A QUOTE
        </span>
        <h1 className="text-3xl font-extrabold text-[#2C221E]">
          맞춤 목공 견적 문의
        </h1>
        <p className="text-sm text-[#6E5C50]">
          작은 선반 하나도 괜찮습니다. 원하시는 공간과 용도를 적어주시면{" "}
          <strong>3D 렌더링 시안 + 상세 견적서</strong>로 회신드리겠습니다.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-[#DDD3C5] bg-white p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#2C221E]">
              성함 / 상호명 *
            </label>
            <input
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="예: 홍길동"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#2C221E]">
              연락처 (전화번호 또는 이메일) *
            </label>
            <input
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="예: 010-1234-5678 / email@example.com"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#2C221E]">
              시공 희망 지역
            </label>
            <input
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="예: 서울 성동구 / 경기 분당"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#2C221E]">
              목공 카테고리
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as WorkCategory)}
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
            >
              {WORK_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#2C221E]">
            제작/시공 제목 *
          </label>
          <input
            required
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
            placeholder="예: 거실 벽면 맞춤 책장 및 수납장"
            className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#2C221E]">
              대략적인 치수
            </label>
            <input
              value={dimensionsNote}
              onChange={(e) => setDimensionsNote(e.target.value)}
              placeholder="예: 가로 2000 × 높이 2100mm"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#2C221E]">
              희망 예산 범위
            </label>
            <input
              value={budgetNote}
              onChange={(e) => setBudgetNote(e.target.value)}
              placeholder="예: 80만 ~ 120만원"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#2C221E]">
              희망 일정
            </label>
            <input
              value={desiredSchedule}
              onChange={(e) => setDesiredSchedule(e.target.value)}
              placeholder="예: 다음 달 중순까지"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#2C221E]">
            상세 요청 내용 *
          </label>
          <textarea
            required
            rows={4}
            value={requestDetails}
            onChange={(e) => setRequestDetails(e.target.value)}
            placeholder="원하시는 수종(오크, 자작나무 등), 수납 구성, 공간 특징 등을 자유롭게 적어주세요."
            className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#C68B59] focus:bg-white"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-[#2C221E]">
            공간 사진 / 참고 이미지 첨부 (선택)
          </label>
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-[#C68B59] bg-[#F7F4EF]/60 px-4 py-5 text-xs font-semibold text-[#5C4B40] transition hover:bg-[#EFE8DD]">
            <Upload className="h-4 w-4 text-[#C68B59]" />
            <span>이미지 파일 선택하기 (JPG, PNG / 4MB 이하)</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>
          {referenceImageUrl && (
            <div className="mt-2 overflow-hidden rounded-2xl border border-[#DDD3C5]">
              <img
                src={referenceImageUrl}
                alt="참고 이미지 미리보기"
                className="max-h-56 w-full object-contain bg-[#F7F4EF]"
              />
            </div>
          )}
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-full bg-[#2C221E] py-3.5 text-sm font-bold text-[#F7F4EF] transition hover:bg-[#3F312B] disabled:opacity-50"
        >
          {submitting ? "접수 중..." : "견적 문의 보내기"}
        </button>
      </form>
    </div>
  );
}
