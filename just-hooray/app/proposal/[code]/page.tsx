import React from "react";
import { notFound } from "next/navigation";
import { getQuoteByCode } from "@/lib/store";
import { ProposalClientView } from "@/components/ProposalClientView";

export const dynamic = "force-dynamic";

export default async function ProposalPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const quote = getQuoteByCode(code);

  if (!quote) {
    notFound();
  }

  return <ProposalClientView initialQuote={quote} />;
}
