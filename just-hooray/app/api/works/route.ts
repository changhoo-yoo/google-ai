import { NextResponse } from "next/server";
import { getPublishedWorks, readDatabase, writeDatabase } from "@/lib/store";
import type { WorkCategory, WorkItem } from "@/lib/types";

export async function GET() {
  return NextResponse.json({ works: getPublishedWorks() });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const summary = String(body.summary || "").trim();
    if (!title || !summary) {
      return NextResponse.json(
        { error: "제목과 설명을 입력해 주세요." },
        { status: 400 }
      );
    }

    const db = readDatabase();
    const newWork: WorkItem = {
      id: `work-${Date.now()}`,
      title,
      category: (body.category as WorkCategory) || "학원 작업물",
      summary,
      woodSpecies: String(body.woodSpecies || "원목 / 집성목"),
      dimensions: String(body.dimensions || "맞춤 치수"),
      duration: String(body.duration || "제작 완료"),
      finish: String(body.finish || "천연 오일 마감"),
      render3dUrl: String(body.render3dUrl || "/samples/stool-3d.svg"),
      finishedImageUrl: String(
        body.finishedImageUrl || "/samples/stool-done.svg"
      ),
      youtubeUrl: body.youtubeUrl ? String(body.youtubeUrl) : undefined,
      steps: Array.isArray(body.steps) ? body.steps : [],
      publishedAt: new Date().toISOString().slice(0, 10),
    };

    db.works.unshift(newWork);
    writeDatabase(db);
    return NextResponse.json({ work: newWork }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "시공 사례 등록 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "id가 필요합니다." }, { status: 400 });
  }
  const db = readDatabase();
  db.works = db.works.filter((w) => w.id !== id);
  writeDatabase(db);
  return NextResponse.json({ ok: true });
}
