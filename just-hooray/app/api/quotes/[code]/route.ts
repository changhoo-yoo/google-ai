import { NextResponse } from "next/server";
import { getQuoteByCode, readDatabase, writeDatabase } from "@/lib/store";
import type { QuoteProject } from "@/lib/types";

export async function GET(
  _req: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const quote = getQuoteByCode(code);
  if (!quote) {
    return NextResponse.json(
      { error: "견적 프로젝트를 찾을 수 없습니다." },
      { status: 404 }
    );
  }
  return NextResponse.json({ quote });
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params;
    const body = await req.json();
    const db = readDatabase();
    const index = db.quotes.findIndex(
      (q) => q.code.toLowerCase() === code.toLowerCase()
    );
    if (index === -1) {
      return NextResponse.json(
        { error: "견적 프로젝트를 찾을 수 없습니다." },
        { status: 404 }
      );
    }

    const current = db.quotes[index];
    const updated: QuoteProject = {
      ...current,
      status: body.status ?? current.status,
      render3dUrl:
        body.render3dUrl !== undefined ? body.render3dUrl : current.render3dUrl,
      proposalSummary:
        body.proposalSummary !== undefined
          ? body.proposalSummary
          : current.proposalSummary,
      woodSpecies:
        body.woodSpecies !== undefined ? body.woodSpecies : current.woodSpecies,
      estimatedDuration:
        body.estimatedDuration !== undefined
          ? body.estimatedDuration
          : current.estimatedDuration,
      validUntil:
        body.validUntil !== undefined ? body.validUntil : current.validUntil,
      lineItems: Array.isArray(body.lineItems)
        ? body.lineItems
        : current.lineItems,
      steps: Array.isArray(body.steps) ? body.steps : current.steps,
      finishedImageUrl:
        body.finishedImageUrl !== undefined
          ? body.finishedImageUrl
          : current.finishedImageUrl,
      youtubeUrl:
        body.youtubeUrl !== undefined ? body.youtubeUrl : current.youtubeUrl,
      clientReplyNote:
        body.clientReplyNote !== undefined
          ? body.clientReplyNote
          : current.clientReplyNote,
      clientRepliedAt:
        body.clientRepliedAt !== undefined
          ? body.clientRepliedAt
          : current.clientRepliedAt,
    };

    db.quotes[index] = updated;
    writeDatabase(db);

    return NextResponse.json({ quote: updated });
  } catch {
    return NextResponse.json(
      { error: "업데이트 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
