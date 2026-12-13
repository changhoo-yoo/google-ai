import { NextResponse } from "next/server";
import {
  generateNextQuoteCode,
  getQuotes,
  readDatabase,
  writeDatabase,
} from "@/lib/store";
import type { QuoteProject, WorkCategory } from "@/lib/types";

export async function GET() {
  const quotes = getQuotes();
  return NextResponse.json({ quotes });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const customerName = String(body.customerName || "").trim();
    const contact = String(body.contact || "").trim();
    const projectTitle = String(body.projectTitle || "").trim();
    const requestDetails = String(body.requestDetails || "").trim();

    if (!customerName || !contact || !projectTitle || !requestDetails) {
      return NextResponse.json(
        { error: "필수 항목(성함, 연락처, 제작 제목, 상세 요청)을 입력해 주세요." },
        { status: 400 }
      );
    }

    const db = readDatabase();
    const code = generateNextQuoteCode(db.quotes);
    const today = new Date().toISOString().slice(0, 10);

    const newQuote: QuoteProject = {
      id: `q-${Date.now()}`,
      code,
      customerName,
      contact,
      region: String(body.region || "협의"),
      category: (body.category as WorkCategory) || "실내 목공",
      projectTitle,
      dimensionsNote: String(body.dimensionsNote || ""),
      budgetNote: String(body.budgetNote || ""),
      desiredSchedule: String(body.desiredSchedule || ""),
      requestDetails,
      referenceImageUrl: body.referenceImageUrl
        ? String(body.referenceImageUrl)
        : undefined,
      status: "new",
      createdAt: today,
      lineItems: [],
      steps: [],
    };

    db.quotes.unshift(newQuote);
    writeDatabase(db);

    return NextResponse.json({ quote: newQuote }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "견적 요청 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
