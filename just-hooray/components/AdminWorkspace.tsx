"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Box,
  Camera,
  CheckCircle2,
  Copy,
  ExternalLink,
  Lock,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import {
  STATUS_LABELS,
  WORK_CATEGORIES,
  type ConstructionStep,
  type QuoteLineItem,
  type QuoteProject,
  type QuoteStatus,
  type WorkCategory,
  type WorkItem,
} from "@/lib/types";

const SAMPLE_IMAGES = [
  { label: "3D 월선반 시안", url: "/samples/shelf-3d.svg" },
  { label: "3D 홈카페 바", url: "/samples/bar-3d.svg" },
  { label: "3D 스툴 도면", url: "/samples/stool-3d.svg" },
  { label: "시공1: 재단·샌딩", url: "/samples/shelf-step1.svg" },
  { label: "시공2: 가조립", url: "/samples/shelf-step2.svg" },
  { label: "완성: 월선반", url: "/samples/shelf-done.svg" },
];

const DEFAULT_PASSCODE =
  process.env.NEXT_PUBLIC_ADMIN_PASSCODE || "hooray2026";

function formatWon(n: number) {
  return new Intl.NumberFormat("ko-KR").format(n) + "원";
}

function readImageFile(
  file: File,
  onSuccess: (dataUrl: string) => void,
  onError: (msg: string) => void
) {
  if (file.size > 4 * 1024 * 1024) {
    onError("이미지는 4MB 이하로 올려주세요.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      onSuccess(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

function subscribeAdminSession(callback: () => void) {
  window.addEventListener("jh-admin-auth", callback);
  return () => window.removeEventListener("jh-admin-auth", callback);
}

function getAdminSessionSnapshot() {
  return sessionStorage.getItem("jh_admin_ok") === "1";
}

function getServerAdminSnapshot() {
  return false;
}

export function AdminWorkspace({
  initialQuotes,
  initialWorks,
}: {
  initialQuotes: QuoteProject[];
  initialWorks: WorkItem[];
}) {
  const unlocked = useSyncExternalStore(
    subscribeAdminSession,
    getAdminSessionSnapshot,
    getServerAdminSnapshot
  );
  const [passInput, setPassInput] = useState("");
  const [passError, setPassError] = useState("");

  const [tab, setTab] = useState<"quotes" | "works">("quotes");
  const [quotes, setQuotes] = useState<QuoteProject[]>(initialQuotes);
  const [works, setWorks] = useState<WorkItem[]>(initialWorks);
  const firstQuote = initialQuotes[0] || null;
  const [selectedCode, setSelectedCode] = useState<string>(
    firstQuote?.code || ""
  );

  // Selected quote editable state
  const selected = quotes.find((q) => q.code === selectedCode) || null;
  const [status, setStatus] = useState<QuoteStatus>(firstQuote?.status || "new");
  const [render3dUrl, setRender3dUrl] = useState(
    firstQuote?.render3dUrl || ""
  );
  const [proposalSummary, setProposalSummary] = useState(
    firstQuote?.proposalSummary || ""
  );
  const [woodSpecies, setWoodSpecies] = useState(
    firstQuote?.woodSpecies || ""
  );
  const [estimatedDuration, setEstimatedDuration] = useState(
    firstQuote?.estimatedDuration || ""
  );
  const [validUntil, setValidUntil] = useState(
    firstQuote?.validUntil || "2026-12-31"
  );
  const [lineItems, setLineItems] = useState<QuoteLineItem[]>(
    firstQuote?.lineItems || []
  );
  const [steps, setSteps] = useState<ConstructionStep[]>(
    firstQuote?.steps || []
  );
  const [finishedImageUrl, setFinishedImageUrl] = useState(
    firstQuote?.finishedImageUrl || ""
  );
  const [youtubeUrl, setYoutubeUrl] = useState(firstQuote?.youtubeUrl || "");

  // New step builder
  const [newStepTitle, setNewStepTitle] = useState("");
  const [newStepNote, setNewStepNote] = useState("");
  const [newStepImage, setNewStepImage] = useState("/samples/shelf-step1.svg");

  // Standalone work creator
  const [workTitle, setWorkTitle] = useState("");
  const [workCategory, setWorkCategory] =
    useState<WorkCategory>("학원 작업물");
  const [workSummary, setWorkSummary] = useState("");
  const [workWood, setWorkWood] = useState("애쉬 원목");
  const [workDim, setWorkDim] = useState("W 900 × D 350 × H 440 mm");
  const [workRenderUrl, setWorkRenderUrl] = useState("/samples/stool-3d.svg");
  const [workDoneUrl, setWorkDoneUrl] = useState("/samples/stool-done.svg");
  const [workYoutube, setWorkYoutube] = useState("");

  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  function selectQuote(q: QuoteProject) {
    setSelectedCode(q.code);
    setStatus(q.status);
    setRender3dUrl(q.render3dUrl || "");
    setProposalSummary(q.proposalSummary || "");
    setWoodSpecies(q.woodSpecies || "");
    setEstimatedDuration(q.estimatedDuration || "");
    setValidUntil(q.validUntil || "2026-12-31");
    setLineItems(q.lineItems || []);
    setSteps(q.steps || []);
    setFinishedImageUrl(q.finishedImageUrl || "");
    setYoutubeUrl(q.youtubeUrl || "");
    setNotice("");
  }

  function handleUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (passInput === DEFAULT_PASSCODE) {
      sessionStorage.setItem("jh_admin_ok", "1");
      window.dispatchEvent(new Event("jh-admin-auth"));
      setPassError("");
    } else {
      setPassError("비밀번호가 맞지 않습니다.");
    }
  }

  function addLineItem() {
    setLineItems((prev) => [
      ...prev,
      {
        id: `li-${Date.now()}`,
        name: "목재 / 자재 항목",
        spec: "규격 입력",
        qty: 1,
        unitPrice: 100000,
      },
    ]);
  }

  function updateLineItem(
    id: string,
    field: keyof QuoteLineItem,
    value: string | number
  ) {
    setLineItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  function removeLineItem(id: string) {
    setLineItems((prev) => prev.filter((item) => item.id !== id));
  }

  async function saveQuoteChanges(overrideSteps?: ConstructionStep[], overrideStatus?: QuoteStatus) {
    if (!selected) return;
    setBusy(true);
    setNotice("");
    try {
      const nextStatus =
        overrideStatus ??
        (status === "new" && (render3dUrl || lineItems.length > 0)
          ? "proposed"
          : status);

      const res = await fetch(`/api/quotes/${selected.code}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: nextStatus,
          render3dUrl,
          proposalSummary,
          woodSpecies,
          estimatedDuration,
          validUntil,
          lineItems,
          steps: overrideSteps ?? steps,
          finishedImageUrl,
          youtubeUrl,
        }),
      });
      const data = await res.json();
      if (res.ok && data.quote) {
        setQuotes((prev) =>
          prev.map((q) => (q.code === selected.code ? data.quote : q))
        );
        setStatus(data.quote.status);
        setNotice("저장되었습니다! 고객 전용 페이지(/proposal/" + selected.code + ")에도 즉시 반영됩니다.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleAddStep() {
    if (!newStepTitle.trim()) return;
    const nextSteps: ConstructionStep[] = [
      ...steps,
      {
        id: `step-${Date.now()}`,
        stepNumber: steps.length + 1,
        title: newStepTitle.trim(),
        date: new Date().toISOString().slice(0, 10),
        note: newStepNote.trim() || "현장 시공 단계 사진을 업데이트했습니다.",
        imageUrl: newStepImage || "/samples/shelf-step1.svg",
      },
    ];
    setSteps(nextSteps);
    setNewStepTitle("");
    setNewStepNote("");
    await saveQuoteChanges(nextSteps, "building");
  }

  async function handleRemoveStep(stepId: string) {
    const filtered = steps
      .filter((s) => s.id !== stepId)
      .map((s, idx) => ({ ...s, stepNumber: idx + 1 }));
    setSteps(filtered);
    await saveQuoteChanges(filtered);
  }

  async function handlePublishToWorks() {
    if (!selected) return;
    setBusy(true);
    setNotice("");
    try {
      await saveQuoteChanges();
      const res = await fetch(`/api/quotes/${selected.code}/publish`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok && data.work) {
        setWorks((prev) => {
          const exists = prev.some((w) => w.id === data.work.id);
          return exists
            ? prev.map((w) => (w.id === data.work.id ? data.work : w))
            : [data.work, ...prev];
        });
        setQuotes((prev) =>
          prev.map((q) =>
            q.code === selected.code
              ? { ...q, status: "completed", publishedWorkId: data.work.id }
              : q
          )
        );
        setNotice(
          `홈페이지 시공 사례(/works/${data.work.id})로 게시되었습니다!`
        );
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleCreateStandaloneWork(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      const res = await fetch("/api/works", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: workTitle,
          category: workCategory,
          summary: workSummary,
          woodSpecies: workWood,
          dimensions: workDim,
          render3dUrl: workRenderUrl,
          finishedImageUrl: workDoneUrl,
          youtubeUrl: workYoutube,
        }),
      });
      const data = await res.json();
      if (res.ok && data.work) {
        setWorks((prev) => [data.work, ...prev]);
        setWorkTitle("");
        setWorkSummary("");
        setNotice("새 시공 사례가 홈페이지에 등록되었습니다!");
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteWork(id: string) {
    const res = await fetch(`/api/works?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setWorks((prev) => prev.filter((w) => w.id !== id));
    }
  }

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 sm:px-6">
        <form
          onSubmit={handleUnlock}
          className="space-y-5 rounded-3xl border border-[#DDD3C5] bg-white p-8 text-center shadow-sm"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE8DD] text-[#2C221E]">
            <Lock className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-extrabold text-[#2C221E]">
              just hooray 관리자 작업실
            </h1>
            <p className="text-xs text-[#6E5C50]">
              견적 요청 확인, 3D 견적서 발송, 시공 실사진 등록을 위한 전용
              공간입니다.
            </p>
          </div>
          <input
            type="password"
            value={passInput}
            onChange={(e) => setPassInput(e.target.value)}
            placeholder="관리자 비밀번호 입력"
            className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/60 px-4 py-2.5 text-center text-sm outline-none focus:border-[#C68B59] focus:bg-white"
          />
          {passError && (
            <div className="text-xs font-semibold text-red-600">
              {passError}
            </div>
          )}
          <button
            type="submit"
            className="w-full rounded-full bg-[#2C221E] py-3 text-xs font-bold text-[#F7F4EF] hover:bg-[#3F312B]"
          >
            작업실 들어가기
          </button>
          <p className="text-[11px] text-[#6E5C50]">
            기본 테스트 비밀번호: <code className="font-mono font-bold">hooray2026</code>
          </p>
        </form>
      </div>
    );
  }

  const totalEstimate = lineItems.reduce(
    (sum, item) => sum + item.qty * item.unitPrice,
    0
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      {/* Header & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD3C5] pb-5">
        <div>
          <span className="text-xs font-bold tracking-wider text-[#4A5D4E] uppercase">
            ADMIN WORKSPACE
          </span>
          <h1 className="text-2xl font-extrabold text-[#2C221E]">
            just hooray 작업 관리실
          </h1>
        </div>
        <div className="flex gap-2 rounded-full border border-[#DDD3C5] bg-white p-1">
          <button
            type="button"
            onClick={() => setTab("quotes")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              tab === "quotes"
                ? "bg-[#2C221E] text-[#F7F4EF]"
                : "text-[#6E5C50]"
            }`}
          >
            견적 · 3D 제안 · 시공 관리 ({quotes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("works")}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              tab === "works"
                ? "bg-[#2C221E] text-[#F7F4EF]"
                : "text-[#6E5C50]"
            }`}
          >
            시공 사례 관리 ({works.length})
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-2xl border border-[#4A5D4E]/30 bg-[#4A5D4E]/10 px-4 py-3 text-xs font-semibold text-[#2C221E]">
          <span>{notice}</span>
          {selected?.publishedWorkId && (
            <Link
              href={`/works/${selected.publishedWorkId}`}
              className="font-bold text-[#4A5D4E] underline"
            >
              게시된 사례 보기 →
            </Link>
          )}
        </div>
      )}

      {tab === "quotes" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Quote Inbox */}
          <aside className="space-y-2.5 lg:col-span-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#6E5C50]">
              <span>견적 요청 목록</span>
              <Link href="/quote" className="text-[#B5743E] hover:underline">
                + 새 견적 테스트
              </Link>
            </div>
            {quotes.map((q) => {
              const active = q.code === selectedCode;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => selectQuote(q)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[#2C221E] bg-white shadow-sm"
                      : "border-[#DDD3C5] bg-white/60 hover:border-[#C68B59]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-[#8C6239]">
                      {q.code}
                    </span>
                    <span className="rounded-full bg-[#EFE8DD] px-2.5 py-0.5 text-[11px] font-bold text-[#2C221E]">
                      {STATUS_LABELS[q.status]}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#2C221E]">
                    {q.customerName} 님 · {q.projectTitle}
                  </div>
                  <div className="mt-1 text-xs text-[#6E5C50]">
                    {q.region} · 단계 사진 {q.steps.length}건
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right: Proposal + Build Tracker + Publish */}
          <div className="space-y-6 lg:col-span-8">
            {!selected ? (
              <div className="rounded-3xl border border-dashed border-[#DDD3C5] bg-white p-12 text-center text-sm text-[#6E5C50]">
                왼쪽에서 프로젝트를 선택해 주세요.
              </div>
            ) : (
              <>
                {/* Customer Request Info & Quick Links */}
                <div className="rounded-3xl border border-[#DDD3C5] bg-white p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-[#8C6239]">
                        {selected.code}
                      </span>
                      <h2 className="text-lg font-extrabold text-[#2C221E]">
                        {selected.projectTitle}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={status}
                        onChange={(e) =>
                          setStatus(e.target.value as QuoteStatus)
                        }
                        className="rounded-full border border-[#DDD3C5] bg-[#F7F4EF] px-3 py-1.5 text-xs font-bold"
                      >
                        {Object.entries(STATUS_LABELS).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>

                      <Link
                        href={`/proposal/${selected.code}`}
                        target="_blank"
                        className="inline-flex items-center gap-1 rounded-full border border-[#DDD3C5] bg-white px-3 py-1.5 text-xs font-bold hover:border-[#C68B59]"
                      >
                        고객 견적서 열기
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(
                            `${window.location.origin}/proposal/${selected.code}`
                          );
                          setNotice("고객 전용 견적서 링크를 복사했습니다.");
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#EFE8DD] px-3 py-1.5 text-xs font-bold text-[#2C221E]"
                      >
                        <Copy className="h-3 w-3" />
                        링크 복사
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2 rounded-2xl bg-[#F7F4EF] p-4 text-xs sm:grid-cols-2">
                    <div>
                      <strong>고객:</strong> {selected.customerName} (
                      {selected.contact})
                    </div>
                    <div>
                      <strong>지역/일정:</strong> {selected.region} /{" "}
                      {selected.desiredSchedule || "협의"}
                    </div>
                    <div>
                      <strong>치수/예산:</strong>{" "}
                      {selected.dimensionsNote || "-"} /{" "}
                      {selected.budgetNote || "-"}
                    </div>
                    <div>
                      <strong>요청 메모:</strong> {selected.requestDetails}
                    </div>
                  </div>

                  {selected.clientReplyNote && (
                    <div className="rounded-2xl border border-[#4A5D4E]/30 bg-[#4A5D4E]/10 px-4 py-2.5 text-xs">
                      <strong className="text-[#4A5D4E]">
                        고객 회신 ({selected.clientRepliedAt}):
                      </strong>{" "}
                      {selected.clientReplyNote}
                    </div>
                  )}
                </div>

                {/* 1. 3D Render & Estimate Builder */}
                <div className="rounded-3xl border border-[#DDD3C5] bg-white p-5 space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center gap-2 text-base font-extrabold text-[#2C221E]">
                      <Box className="h-4 w-4 text-[#C68B59]" />
                      1. 3D 렌더링 시안 &amp; 견적서·제안서 작성
                    </h3>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => saveQuoteChanges()}
                      className="rounded-full bg-[#2C221E] px-4 py-2 text-xs font-bold text-[#F7F4EF] hover:bg-[#3F312B] disabled:opacity-50"
                    >
                      견적서·시안 저장
                    </button>
                  </div>

                  {/* 3D Render Picker/Upload */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="space-y-2 sm:col-span-5">
                      <div className="text-xs font-bold">3D 렌더링 이미지</div>
                      <div className="overflow-hidden rounded-2xl border border-[#DDD3C5] bg-[#F7F4EF]">
                        {render3dUrl ? (
                          <img
                            src={render3dUrl}
                            alt="3D 시안"
                            className="h-36 w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-36 items-center justify-center text-xs text-[#6E5C50]">
                            3D 이미지 미등록
                          </div>
                        )}
                      </div>
                      <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-[#C68B59] py-2 text-xs font-semibold text-[#5C4B40] hover:bg-[#F7F4EF]">
                        <Upload className="h-3.5 w-3.5" />
                        3D 이미지 파일 업로드
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              readImageFile(f, setRender3dUrl, setNotice);
                            }
                          }}
                        />
                      </label>
                      <select
                        value=""
                        onChange={(e) => {
                          if (e.target.value) setRender3dUrl(e.target.value);
                        }}
                        className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF] px-2.5 py-1.5 text-xs"
                      >
                        <option value="">샘플 3D 도면 불러오기...</option>
                        {SAMPLE_IMAGES.slice(0, 3).map((s) => (
                          <option key={s.url} value={s.url}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-3 sm:col-span-7">
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <input
                          value={woodSpecies}
                          onChange={(e) => setWoodSpecies(e.target.value)}
                          placeholder="추천 수종 (예: 화이트오크 24T)"
                          className="rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
                        />
                        <input
                          value={estimatedDuration}
                          onChange={(e) => setEstimatedDuration(e.target.value)}
                          placeholder="예상 기간 (예: 5일 소요)"
                          className="rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
                        />
                      </div>
                      <textarea
                        rows={4}
                        value={proposalSummary}
                        onChange={(e) => setProposalSummary(e.target.value)}
                        placeholder="고객에게 전할 제안 설명 (설계 포인트, 수종 특징, 마감 방식 등)"
                        className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  {/* Line Items */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">
                        항목별 견적 내역 (총액:{" "}
                        <span className="text-[#B5743E]">
                          {formatWon(totalEstimate)}
                        </span>
                        )
                      </span>
                      <button
                        type="button"
                        onClick={addLineItem}
                        className="inline-flex items-center gap-1 rounded-full bg-[#EFE8DD] px-3 py-1 text-xs font-bold text-[#2C221E]"
                      >
                        <Plus className="h-3 w-3" />
                        항목 추가
                      </button>
                    </div>

                    {lineItems.map((item) => (
                      <div
                        key={item.id}
                        className="grid grid-cols-12 items-center gap-2 rounded-xl border border-[#EFE8DD] bg-[#FBF8F3] p-2 text-xs"
                      >
                        <input
                          value={item.name}
                          onChange={(e) =>
                            updateLineItem(item.id, "name", e.target.value)
                          }
                          placeholder="품목명"
                          className="col-span-4 rounded-lg border border-[#DDD3C5] bg-white px-2.5 py-1.5"
                        />
                        <input
                          value={item.spec}
                          onChange={(e) =>
                            updateLineItem(item.id, "spec", e.target.value)
                          }
                          placeholder="규격/비고"
                          className="col-span-3 rounded-lg border border-[#DDD3C5] bg-white px-2.5 py-1.5"
                        />
                        <input
                          type="number"
                          min={1}
                          value={item.qty}
                          onChange={(e) =>
                            updateLineItem(
                              item.id,
                              "qty",
                              Number(e.target.value) || 1
                            )
                          }
                          className="col-span-2 rounded-lg border border-[#DDD3C5] bg-white px-2 py-1.5 text-right"
                        />
                        <input
                          type="number"
                          step={10000}
                          value={item.unitPrice}
                          onChange={(e) =>
                            updateLineItem(
                              item.id,
                              "unitPrice",
                              Number(e.target.value) || 0
                            )
                          }
                          className="col-span-2 rounded-lg border border-[#DDD3C5] bg-white px-2 py-1.5 text-right"
                        />
                        <button
                          type="button"
                          onClick={() => removeLineItem(item.id)}
                          className="col-span-1 flex justify-center text-[#6E5C50] hover:text-red-600"
                          aria-label="삭제"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Step-by-Step Construction Photo Logger */}
                <div className="rounded-3xl border border-[#DDD3C5] bg-white p-5 space-y-4">
                  <h3 className="flex items-center gap-2 text-base font-extrabold text-[#2C221E]">
                    <Camera className="h-4 w-4 text-[#4A5D4E]" />
                    2. 시공 단계 실사진 업로드 (고객 링크 실시간 공유)
                  </h3>

                  {steps.length > 0 && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {steps.map((s) => (
                        <div
                          key={s.id}
                          className="flex items-start gap-3 rounded-2xl border border-[#DDD3C5] bg-[#F7F4EF]/60 p-3"
                        >
                          <img
                            src={s.imageUrl}
                            alt={s.title}
                            className="h-16 w-20 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0 flex-1 space-y-0.5 text-xs">
                            <div className="font-bold text-[#4A5D4E]">
                              STEP {s.stepNumber} · {s.date}
                            </div>
                            <div className="truncate font-bold text-[#2C221E]">
                              {s.title}
                            </div>
                            <div className="line-clamp-2 text-[#6E5C50]">
                              {s.note}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveStep(s.id)}
                            className="text-[#6E5C50] hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add New Step Form */}
                  <div className="space-y-3 rounded-2xl border border-dashed border-[#C68B59] bg-[#FBF8F3] p-4">
                    <div className="text-xs font-bold text-[#2C221E]">
                      + 새 시공 단계 사진 추가
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <input
                        value={newStepTitle}
                        onChange={(e) => setNewStepTitle(e.target.value)}
                        placeholder="단계 제목 (예: 현장 설치 및 오일 마감)"
                        className="rounded-xl border border-[#DDD3C5] bg-white px-3 py-2 text-xs"
                      />
                      <select
                        value={newStepImage}
                        onChange={(e) => setNewStepImage(e.target.value)}
                        className="rounded-xl border border-[#DDD3C5] bg-white px-3 py-2 text-xs"
                      >
                        {SAMPLE_IMAGES.slice(3).map((s) => (
                          <option key={s.url} value={s.url}>
                            샘플 사진: {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      value={newStepNote}
                      onChange={(e) => setNewStepNote(e.target.value)}
                      placeholder="고객님께 전달할 현장 메모"
                      className="w-full rounded-xl border border-[#DDD3C5] bg-white px-3 py-2 text-xs"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DDD3C5] bg-white px-3 py-1.5 text-xs font-semibold">
                        <Upload className="h-3.5 w-3.5 text-[#C68B59]" />
                        직접 촬영한 실사진 선택
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              readImageFile(f, setNewStepImage, setNotice);
                            }
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        disabled={busy || !newStepTitle.trim()}
                        onClick={handleAddStep}
                        className="rounded-full bg-[#4A5D4E] px-4 py-2 text-xs font-bold text-white hover:bg-[#3A4A3D] disabled:opacity-50"
                      >
                        시공 사진 올리고 공유하기
                      </button>
                    </div>
                  </div>
                </div>

                {/* 3. Publish to Homepage /works */}
                <div className="rounded-3xl border border-[#DDD3C5] bg-[#EFE8DD]/70 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2 text-base font-extrabold text-[#2C221E]">
                        <Sparkles className="h-4 w-4 text-[#B5743E]" />
                        3. 완성 후 홈페이지 시공 사례로 가져오기
                      </h3>
                      <p className="text-xs text-[#6E5C50]">
                        위 3D 시안과 시공 단계 실사진들을 그대로 홈페이지{" "}
                        <code>/works</code> 시공 사례로 발행합니다.
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={handlePublishToWorks}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2C221E] px-5 py-2.5 text-xs font-bold text-[#F7F4EF] hover:bg-[#3F312B] disabled:opacity-50"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#C68B59]" />
                      {selected.publishedWorkId
                        ? "시공 사례 업데이트"
                        : "홈페이지 시공 사례로 게시"}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="text-xs font-bold">
                        유튜브 / 릴스 영상 링크 (선택)
                      </label>
                      <input
                        value={youtubeUrl}
                        onChange={(e) => setYoutubeUrl(e.target.value)}
                        placeholder="https://www.youtube.com/..."
                        className="w-full rounded-xl border border-[#DDD3C5] bg-white px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold">
                        최종 완성 대표 사진 (선택)
                      </label>
                      <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DDD3C5] bg-white px-3 py-2 text-xs font-semibold">
                        <Upload className="h-3.5 w-3.5 text-[#C68B59]" />
                        완성 사진 교체/업로드
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              readImageFile(f, setFinishedImageUrl, setNotice);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      ) : (
        /* Tab 2: Works Manager */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleCreateStandaloneWork}
            className="space-y-4 rounded-3xl border border-[#DDD3C5] bg-white p-5 lg:col-span-5"
          >
            <h2 className="text-base font-extrabold text-[#2C221E]">
              + 학원 작업물 / 기존 시공 사례 직접 추가
            </h2>
            <input
              required
              value={workTitle}
              onChange={(e) => setWorkTitle(e.target.value)}
              placeholder="작업물 제목 (예: 오크 원목 사이드 테이블)"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
            />
            <select
              value={workCategory}
              onChange={(e) =>
                setWorkCategory(e.target.value as WorkCategory)
              }
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
            >
              {WORK_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-2">
              <input
                value={workWood}
                onChange={(e) => setWorkWood(e.target.value)}
                placeholder="사용 수종"
                className="rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
              />
              <input
                value={workDim}
                onChange={(e) => setWorkDim(e.target.value)}
                placeholder="치수"
                className="rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
              />
            </div>
            <textarea
              required
              rows={3}
              value={workSummary}
              onChange={(e) => setWorkSummary(e.target.value)}
              placeholder="작업 설명 및 배운 점"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
            />
            <input
              value={workYoutube}
              onChange={(e) => setWorkYoutube(e.target.value)}
              placeholder="YouTube 영상 링크 (선택)"
              className="w-full rounded-xl border border-[#DDD3C5] bg-[#F7F4EF]/50 px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <label className="flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-dashed border-[#C68B59] py-2 text-xs font-semibold">
                <Upload className="h-3.5 w-3.5" />
                3D 시안 올리기
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) readImageFile(f, setWorkRenderUrl, setNotice);
                  }}
                />
              </label>
              <label className="flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-dashed border-[#4A5D4E] py-2 text-xs font-semibold">
                <Upload className="h-3.5 w-3.5" />
                완성 사진 올리기
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) readImageFile(f, setWorkDoneUrl, setNotice);
                  }}
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-[#2C221E] py-2.5 text-xs font-bold text-[#F7F4EF]"
            >
              시공 사례 등록하기
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            <h2 className="text-base font-extrabold text-[#2C221E]">
              현재 공개 중인 시공 사례
            </h2>
            {works.map((w) => (
              <div
                key={w.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#DDD3C5] bg-white p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={w.finishedImageUrl}
                    alt={w.title}
                    className="h-14 w-14 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-[#8C6239]">
                      {w.category} · {w.publishedAt}
                    </span>
                    <div className="truncate text-sm font-bold text-[#2C221E]">
                      {w.title}
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/works/${w.id}`}
                    className="rounded-full border border-[#DDD3C5] px-3 py-1 text-xs font-semibold hover:border-[#2C221E]"
                  >
                    보기
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDeleteWork(w.id)}
                    className="rounded-full p-1.5 text-[#6E5C50] hover:text-red-600"
                    aria-label="삭제"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
