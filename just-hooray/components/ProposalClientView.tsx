"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Copy,
  Layers,
  Printer,
  Send,
  ExternalLink,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { STATUS_LABELS, type QuoteProject } from "@/lib/types";

function formatWon(n: number) {
  return new Intl.NumberFormat("ko-KR").format(n) + "원";
}

export function ProposalClientView({
  initialQuote,
}: {
  initialQuote: QuoteProject;
}) {
  const [quote, setQuote] = useState<QuoteProject>(initialQuote);
  const [replyText, setReplyText] = useState(initialQuote.clientReplyNote || "");
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");

  const totalAmount = quote.lineItems.reduce(
    (sum, item) => sum + item.qty * item.unitPrice,
    0
  );

  async function handleCopyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleClientReply(accept: boolean) {
    setSaving(true);
    setFeedback("");
    try {
      const res = await fetch(`/api/quotes/${quote.code}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: accept ? "accepted" : quote.status,
          clientReplyNote:
            replyText.trim() ||
            (accept ? "견적 및 3D 시안을 확인하고 진행을 수락합니다." : ""),
          clientRepliedAt: new Date().toISOString().slice(0, 10),
        }),
      });
      const data = await res.json();
      if (res.ok && data.quote) {
        setQuote(data.quote);
        setFeedback(
          accept
            ? "수락 의사가 전달되었습니다! 곧 자재 준비 및 시공 일정을 안내해 드리겠습니다."
            : "요청하신 메모가 작업실로 전달되었습니다."
        );
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDD3C5] bg-white px-4 py-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-[#EFE8DD] px-2.5 py-1 font-mono font-bold text-[#8C6239]">
            {quote.code}
          </span>
          <span className="rounded-full bg-[#4A5D4E]/15 px-2.5 py-1 font-bold text-[#4A5D4E]">
            {STATUS_LABELS[quote.status]}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-[#F7F4EF] px-3.5 py-1.5 text-xs font-semibold text-[#2C221E] hover:border-[#C68B59]"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? "링크 복사됨!" : "페이지 링크 복사"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2C221E] px-4 py-1.5 text-xs font-bold text-[#F7F4EF] hover:bg-[#3F312B]"
          >
            <Printer className="h-3.5 w-3.5" />
            인쇄 / PDF 저장
          </button>
        </div>
      </div>

      {/* Published Notice */}
      {quote.publishedWorkId && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#4A5D4E]/30 bg-[#4A5D4E]/10 px-5 py-3.5 text-xs">
          <span className="font-semibold text-[#2C221E]">
            이 프로젝트는 시공이 완료되어 홈페이지 시공 사례에 등록되었습니다.
          </span>
          <Link
            href={`/works/${quote.publishedWorkId}`}
            className="inline-flex items-center gap-1 font-bold text-[#4A5D4E] underline"
          >
            시공 사례 페이지 보기
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Printable Estimate & Proposal Sheet */}
      <article className="space-y-8 rounded-3xl border border-[#DDD3C5] bg-white p-6 sm:p-10 shadow-sm">
        {/* Document Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#DDD3C5] pb-6 sm:flex-row sm:items-center">
          <BrandLogo size="md" showSubtitle />
          <div className="text-left sm:text-right">
            <div className="text-xs font-bold text-[#B5743E]">
              3D DESIGN PROPOSAL &amp; ESTIMATE
            </div>
            <h1 className="text-xl font-extrabold text-[#2C221E]">
              맞춤 목공 제안서 및 견적서
            </h1>
            <div className="mt-1 font-mono text-xs text-[#6E5C50]">
              문서번호: {quote.code} · 작성일: {quote.createdAt}
            </div>
          </div>
        </div>

        {/* Client & Project Info */}
        <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[#F7F4EF] p-5 text-xs sm:grid-cols-2">
          <div className="space-y-1.5">
            <div>
              <span className="font-semibold text-[#6E5C50]">고객명: </span>
              <span className="font-bold text-[#2C221E]">
                {quote.customerName} 님
              </span>
            </div>
            <div>
              <span className="font-semibold text-[#6E5C50]">프로젝트: </span>
              <span className="font-bold text-[#2C221E]">
                {quote.projectTitle}
              </span>
            </div>
            <div>
              <span className="font-semibold text-[#6E5C50]">시공 지역: </span>
              <span>{quote.region}</span>
            </div>
          </div>
          <div className="space-y-1.5">
            <div>
              <span className="font-semibold text-[#6E5C50]">추천 수종: </span>
              <span className="font-bold text-[#2C221E]">
                {quote.woodSpecies || "상담 후 확정"}
              </span>
            </div>
            <div>
              <span className="font-semibold text-[#6E5C50]">
                예상 작업 기간:{" "}
              </span>
              <span>{quote.estimatedDuration || "협의"}</span>
            </div>
            <div>
              <span className="font-semibold text-[#6E5C50]">
                견적 유효기간:{" "}
              </span>
              <span>{quote.validUntil || "발송일로부터 14일"}</span>
            </div>
          </div>
        </div>

        {/* 3D Design Proposal */}
        <div className="space-y-3">
          <h2 className="text-base font-extrabold text-[#2C221E]">
            1. 3D 렌더링 설계 시안 &amp; 제안 설명
          </h2>
          {quote.render3dUrl ? (
            <div className="overflow-hidden rounded-2xl border border-[#DDD3C5] bg-[#F7F4EF]">
              <img
                src={quote.render3dUrl}
                alt={`${quote.projectTitle} 3D 시안`}
                className="max-h-[420px] w-full object-contain"
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#DDD3C5] bg-[#F7F4EF]/60 p-8 text-center text-xs text-[#6E5C50]">
              아직 3D 렌더링 시안을 준비 중입니다. 완성되는 대로 이곳에
              업로드됩니다.
            </div>
          )}
          {quote.proposalSummary && (
            <p className="rounded-2xl border border-[#EFE8DD] bg-[#FBF8F3] p-4 text-sm leading-relaxed text-[#4C3D34]">
              {quote.proposalSummary}
            </p>
          )}
        </div>

        {/* Itemized Estimate Table */}
        <div className="space-y-3">
          <h2 className="text-base font-extrabold text-[#2C221E]">
            2. 상세 견적 내역
          </h2>
          {quote.lineItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#DDD3C5] bg-[#F7F4EF]/60 p-6 text-center text-xs text-[#6E5C50]">
              상세 견적 항목을 산출 중입니다.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#DDD3C5]">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#EFE8DD] text-[#2C221E]">
                  <tr>
                    <th className="px-4 py-3 font-bold">항목</th>
                    <th className="px-4 py-3 font-bold">규격 / 비고</th>
                    <th className="px-4 py-3 text-right font-bold">수량</th>
                    <th className="px-4 py-3 text-right font-bold">단가</th>
                    <th className="px-4 py-3 text-right font-bold">금액</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8DD]">
                  {quote.lineItems.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3 font-semibold text-[#2C221E]">
                        {item.name}
                      </td>
                      <td className="px-4 py-3 text-[#6E5C50]">{item.spec}</td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        {item.qty}
                      </td>
                      <td className="px-4 py-3 text-right tabular-nums">
                        {formatWon(item.unitPrice)}
                      </td>
                      <td className="px-4 py-3 text-right font-bold tabular-nums text-[#2C221E]">
                        {formatWon(item.qty * item.unitPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-[#F7F4EF]">
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-3.5 text-right text-sm font-bold text-[#2C221E]"
                    >
                      총 견적 합계
                    </td>
                    <td className="px-4 py-3.5 text-right text-base font-extrabold tabular-nums text-[#B5743E]">
                      {formatWon(totalAmount)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>

        {/* Client Acceptance / Feedback (hidden on print) */}
        {quote.lineItems.length > 0 && (
          <div className="no-print space-y-3 rounded-2xl border border-[#DDD3C5] bg-[#F7F4EF]/80 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#2C221E]">
                고객님 확인 및 의견 남기기
              </h3>
              {quote.clientRepliedAt && (
                <span className="text-xs font-semibold text-[#4A5D4E]">
                  최근 회신일: {quote.clientRepliedAt}
                </span>
              )}
            </div>
            <textarea
              rows={2}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="수락 메시지나 변경하고 싶은 치수·색상 의견을 적어주세요."
              className="w-full rounded-xl border border-[#DDD3C5] bg-white px-3.5 py-2 text-xs outline-none focus:border-[#C68B59]"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={saving}
                onClick={() => handleClientReply(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#4A5D4E] px-4 py-2 text-xs font-bold text-white hover:bg-[#3A4A3D] disabled:opacity-50"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                이 3D 시안과 견적으로 진행 수락
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleClientReply(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3C5] bg-white px-4 py-2 text-xs font-bold text-[#2C221E] hover:border-[#C68B59] disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                수정 요청 / 메모 보내기
              </button>
            </div>
            {feedback && (
              <div className="text-xs font-semibold text-[#4A5D4E]">
                {feedback}
              </div>
            )}
          </div>
        )}

        {/* 3. Live Construction Step Photos */}
        <div className="space-y-4 border-t border-[#DDD3C5] pt-6">
          <div>
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#2C221E]">
              <Layers className="h-4 w-4 text-[#4A5D4E]" />
              3. 실시간 시공 단계 실사진 보고
            </h2>
            <p className="mt-1 text-xs text-[#6E5C50]">
              작업이 진행되면서 목수가 직접 찍어 올리는 공정 사진이 이곳에
              순서대로 공유됩니다.
            </p>
          </div>

          {quote.steps.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#DDD3C5] bg-[#F7F4EF]/60 p-6 text-center text-xs text-[#6E5C50]">
              아직 시공 단계 사진이 등록되지 않았습니다. 작업 착수 후 단계별
              사진을 올려드립니다.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {quote.steps.map((step) => (
                <div
                  key={step.id}
                  className="overflow-hidden rounded-2xl border border-[#DDD3C5] bg-[#FBF8F3]"
                >
                  <img
                    src={step.imageUrl}
                    alt={step.title}
                    className="h-48 w-full object-cover"
                  />
                  <div className="space-y-1 p-4">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="rounded-full bg-[#4A5D4E] px-2 py-0.5 font-mono font-bold text-white">
                        STEP {String(step.stepNumber).padStart(2, "0")}
                      </span>
                      <span className="text-[#6E5C50]">{step.date}</span>
                    </div>
                    <div className="text-sm font-bold text-[#2C221E]">
                      {step.title}
                    </div>
                    <p className="text-xs leading-relaxed text-[#5C4B40]">
                      {step.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
