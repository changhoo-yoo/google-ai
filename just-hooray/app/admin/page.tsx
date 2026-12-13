import React from "react";
import { getPublishedWorks, getQuotes } from "@/lib/store";
import { AdminWorkspace } from "@/components/AdminWorkspace";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const quotes = getQuotes();
  const works = getPublishedWorks();

  return <AdminWorkspace initialQuotes={quotes} initialWorks={works} />;
}
