import fs from "node:fs";
import path from "node:path";
import type { Database, QuoteProject, WorkItem } from "./types";

const SEED_DATA: Database = {
  works: [
    {
      id: "work-oak-shelf",
      title: "성수동 화이트오크 벽면 월선반 & 하부 수납장",
      category: "실내 목공",
      summary:
        "3D 렌더링으로 먼저 벽면 비율과 수납 동선을 잡은 뒤, 공방 가조립과 현장 수평 시공 과정을 투명하게 기록해 완성한 거실 맞춤 목공입니다.",
      woodSpecies: "북미산 화이트오크 집성목 24T",
      dimensions: "W 2400 × D 350 × H 2100 mm",
      duration: "5일 (가공 3일 + 현장 설치 2일)",
      finish: "친환경 하드왁스 오일 2회 마감",
      render3dUrl: "/samples/shelf-3d.svg",
      finishedImageUrl: "/samples/shelf-done.svg",
      youtubeUrl: "https://www.youtube.com/results?search_query=just+hooray",
      publishedAt: "2026-11-28",
      steps: [
        {
          id: "st-1",
          stepNumber: 1,
          title: "판재 재단 및 #220 샌딩",
          date: "2026-11-22",
          note: "3D 도면 치수표에 맞춰 화이트오크 집성목을 1mm 오차 이내로 재단하고, 모서리를 부드럽게 라운드 가공했습니다.",
          imageUrl: "/samples/shelf-step1.svg",
        },
        {
          id: "st-2",
          stepNumber: 2,
          title: "공방 가조립 & 도어 간격 점검",
          date: "2026-11-24",
          note: "현장 반입 전 공방에서 하부 수납장 3도어를 가조립해 문짝 유격(2mm)과 수평을 미리 맞췄습니다.",
          imageUrl: "/samples/shelf-step2.svg",
        },
        {
          id: "st-3",
          stepNumber: 3,
          title: "현장 벽면 앙카 고정 & 오일 마감",
          date: "2026-11-27",
          note: "상부 월선반 브라켓 수평 고정 후 하드왁스 오일을 2회 도포해 따뜻한 나무 결을 살렸습니다.",
          imageUrl: "/samples/shelf-done.svg",
        },
      ],
    },
    {
      id: "work-homecafe-bar",
      title: "연남동 자작나무 홈카페 바 테이블",
      category: "맞춤 가구",
      summary:
        "좁은 주방 벽면을 활용해 커피 머신과 드립 도구를 깔끔하게 올릴 수 있도록 3D 시안부터 발받침 높이까지 맞춤 설계한 바 테이블입니다.",
      woodSpecies: "러시아산 자작나무 합판 + 애쉬 원목 다리",
      dimensions: "W 1600 × D 600 × H 920 mm",
      duration: "4일",
      finish: "무광 바니쉬 생활방수 코팅",
      render3dUrl: "/samples/bar-3d.svg",
      finishedImageUrl: "/samples/bar-done.svg",
      youtubeUrl: "https://www.youtube.com/results?search_query=just+hooray",
      publishedAt: "2026-11-15",
      steps: [
        {
          id: "bar-1",
          stepNumber: 1,
          title: "3D 치수 확정 및 자작나무 집성",
          date: "2026-11-11",
          note: "커피 머신 깊이에 맞춰 상판 깊이 600mm, 발받침 높이 220mm로 3D 렌더링을 확정했습니다.",
          imageUrl: "/samples/shelf-step1.svg",
        },
        {
          id: "bar-2",
          stepNumber: 2,
          title: "하부 프레임 조립 & 방수 마감",
          date: "2026-11-14",
          note: "물기가 닿는 홈카페 특성을 고려해 생활방수 무광 코팅을 3회 얇게 올렸습니다.",
          imageUrl: "/samples/bar-done.svg",
        },
      ],
    },
    {
      id: "work-academy-stool",
      title: "전통 장부맞춤 원목 벤치 스툴 (학원 과정)",
      category: "학원 작업물",
      summary:
        "철물 피스를 최소화하고 장부맞춤(Mortise & Tenon) 구조로 튼튼하게 짜 맞춘 목공 학원 실습 결과물입니다.",
      woodSpecies: "애쉬(물푸레나무) 원목",
      dimensions: "W 900 × D 320 × H 440 mm",
      duration: "3일",
      finish: "천연 오일 마감",
      render3dUrl: "/samples/stool-3d.svg",
      finishedImageUrl: "/samples/stool-done.svg",
      publishedAt: "2026-10-30",
      steps: [
        {
          id: "st-a1",
          stepNumber: 1,
          title: "장부 촉 가공 및 각도 재단",
          date: "2026-10-28",
          note: "다리 기울기 8도를 맞춰 끌과 루터로 장부 홈을 정밀하게 파냈습니다.",
          imageUrl: "/samples/shelf-step2.svg",
        },
        {
          id: "st-a2",
          stepNumber: 2,
          title: "클램핑 압착 및 오일링 완성",
          date: "2026-10-30",
          note: "목공 본드 압착 후 400방까지 샌딩해 손에 닿는 촉감을 매끄럽게 마무리했습니다.",
          imageUrl: "/samples/stool-done.svg",
        },
      ],
    },
  ],
  quotes: [
    {
      id: "q-1",
      code: "JH-2026-01",
      customerName: "김민수",
      contact: "010-4821-1904 / minsu.kim@example.com",
      region: "서울 마포구",
      category: "실내 목공",
      projectTitle: "거실 한쪽 벽면 맞춤 원목 책장 & 수납장",
      dimensionsNote: "가로 약 2400mm × 높이 2100mm",
      budgetNote: "100만 ~ 130만원대",
      desiredSchedule: "1월 초 설치 희망",
      requestDetails:
        "거실 창가 옆 벽면에 따뜻한 오크 톤의 상부 월선반과 하부 도어 수납장을 맞추고 싶습니다. 3D로 미리 모양을 보고 결정하고 싶어요.",
      status: "building",
      createdAt: "2026-12-08",
      render3dUrl: "/samples/shelf-3d.svg",
      proposalSummary:
        "창가 채광과 잘 어울리는 북미산 화이트오크 24T 집성목으로 설계했습니다. 상부 2단 오픈 선반으로 답답함을 줄이고, 하부 3도어 수납장으로 실용성을 확보한 구성입니다.",
      woodSpecies: "화이트오크 24T 집성목 + 댐퍼 경첩",
      estimatedDuration: "계약 후 약 5~6일 소요",
      validUntil: "2026-12-31",
      lineItems: [
        {
          id: "li-1",
          name: "화이트오크 24T 집성목 판재",
          spec: "재단·엣지 마감 포함",
          qty: 3,
          unitPrice: 160000,
        },
        {
          id: "li-2",
          name: "블룸 댐퍼 경첩 및 브라켓 철물",
          spec: "하드왁스 오일 포함",
          qty: 1,
          unitPrice: 120000,
        },
        {
          id: "li-3",
          name: "공방 가공 및 현장 설치 시공비",
          spec: "3D 설계·운반·수평 설치",
          qty: 1,
          unitPrice: 450000,
        },
      ],
      clientReplyNote: "3D 시안 아주 마음에 듭니다! 이대로 진행 부탁드립니다.",
      clientRepliedAt: "2026-12-10",
      steps: [
        {
          id: "qs-1",
          stepNumber: 1,
          title: "화이트오크 판재 재단 & 샌딩 완료",
          date: "2026-12-11",
          note: "승인해 주신 3D 도면대로 판재 재단과 220방 샌딩을 마쳤습니다.",
          imageUrl: "/samples/shelf-step1.svg",
        },
        {
          id: "qs-2",
          stepNumber: 2,
          title: "공방 가조립 & 도어 간격 점검",
          date: "2026-12-12",
          note: "하부 수납장 3도어 간격 체크 완료했습니다. 곧 현장 설치 일정 잡겠습니다.",
          imageUrl: "/samples/shelf-step2.svg",
        },
      ],
      finishedImageUrl: "/samples/shelf-done.svg",
      youtubeUrl: "https://www.youtube.com/results?search_query=just+hooray",
    },
    {
      id: "q-2",
      code: "JH-2026-02",
      customerName: "박지연",
      contact: "jiyeon.park@example.com",
      region: "경기 성남시 분당구",
      category: "맞춤 가구",
      projectTitle: "주방 틈새 팬트리 수납장 제작",
      dimensionsNote: "폭 750mm × 깊이 450mm × 높이 1800mm",
      budgetNote: "60만 ~ 80만원",
      desiredSchedule: "1월 중순",
      requestDetails:
        "냉장고 옆 애매한 틈새 공간에 맞는 원목 수납장을 찾고 있습니다. 밝은 자작나무 느낌이면 좋겠습니다.",
      status: "new",
      createdAt: "2026-12-13",
      lineItems: [],
      steps: [],
    },
  ],
};

function resolveDbPath(): string {
  const localDir = path.join(process.cwd(), "data");
  const localFile = path.join(localDir, "db.json");
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    // Verify writability
    fs.accessSync(localDir, fs.constants.W_OK);
    return localFile;
  } catch {
    return "/tmp/just-hooray-db.json";
  }
}

export function readDatabase(): Database {
  const dbPath = resolveDbPath();
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify(SEED_DATA, null, 2), "utf-8");
    return structuredClone(SEED_DATA);
  }
  try {
    const raw = fs.readFileSync(dbPath, "utf-8");
    return JSON.parse(raw) as Database;
  } catch {
    return structuredClone(SEED_DATA);
  }
}

export function writeDatabase(db: Database): void {
  const dbPath = resolveDbPath();
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function getPublishedWorks(): WorkItem[] {
  const db = readDatabase();
  return [...db.works].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function getWorkById(id: string): WorkItem | undefined {
  const db = readDatabase();
  return db.works.find((w) => w.id === id);
}

export function getQuotes(): QuoteProject[] {
  const db = readDatabase();
  return [...db.quotes].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getQuoteByCode(code: string): QuoteProject | undefined {
  const db = readDatabase();
  return db.quotes.find((q) => q.code.toLowerCase() === code.toLowerCase());
}

export function generateNextQuoteCode(quotes: QuoteProject[]): string {
  const year = new Date().getFullYear();
  const nextNum = quotes.length + 1;
  return `JH-${year}-${String(nextNum).padStart(2, "0")}`;
}

export function publishQuoteToWorks(code: string): WorkItem | null {
  const db = readDatabase();
  const quoteIndex = db.quotes.findIndex(
    (q) => q.code.toLowerCase() === code.toLowerCase()
  );
  if (quoteIndex === -1) return null;

  const quote = db.quotes[quoteIndex];
  const today = new Date().toISOString().slice(0, 10);
  const workId = quote.publishedWorkId || `work-${quote.code.toLowerCase()}`;
  const lastStepImage =
    quote.steps.length > 0
      ? quote.steps[quote.steps.length - 1].imageUrl
      : undefined;

  const newWork: WorkItem = {
    id: workId,
    title: quote.projectTitle,
    category: quote.category,
    summary:
      quote.proposalSummary ||
      `${quote.region}에서 진행한 ${quote.projectTitle} 맞춤 목공 프로젝트입니다.`,
    woodSpecies: quote.woodSpecies || "맞춤 원목/집성목",
    dimensions: quote.dimensionsNote || "현장 실측 맞춤",
    duration: quote.estimatedDuration || "협의 일정 완료",
    finish: "친환경 오일 마감",
    render3dUrl: quote.render3dUrl || "/samples/shelf-3d.svg",
    finishedImageUrl:
      quote.finishedImageUrl ||
      lastStepImage ||
      quote.render3dUrl ||
      "/samples/shelf-done.svg",
    youtubeUrl: quote.youtubeUrl,
    steps: quote.steps,
    sourceProposalCode: quote.code,
    publishedAt: today,
  };

  const existingWorkIndex = db.works.findIndex((w) => w.id === workId);
  if (existingWorkIndex >= 0) {
    db.works[existingWorkIndex] = newWork;
  } else {
    db.works.unshift(newWork);
  }

  db.quotes[quoteIndex] = {
    ...quote,
    status: "completed",
    publishedWorkId: workId,
  };

  writeDatabase(db);
  return newWork;
}
