import { NextResponse } from "next/server";
import { publishQuoteToWorks } from "@/lib/store";

export async function POST(
  _req: Request,
  context: { params: Promise<{ code: string }> }
) {
  const { code } = await context.params;
  const work = publishQuoteToWorks(code);
  if (!work) {
    return NextResponse.json(
      { error: "게시할 프로젝트를 찾을 수 없습니다." },
      { status: 404 }
    );
  }
  return NextResponse.json({ work });
}
