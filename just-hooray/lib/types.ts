export type WorkCategory =
  | "실내 목공"
  | "맞춤 가구"
  | "학원 작업물"
  | "호주 현장";

export type QuoteStatus =
  | "new"
  | "proposed"
  | "accepted"
  | "building"
  | "completed";

export interface ConstructionStep {
  id: string;
  stepNumber: number;
  title: string;
  date: string;
  note: string;
  imageUrl: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category: WorkCategory;
  summary: string;
  woodSpecies: string;
  dimensions: string;
  duration: string;
  finish: string;
  render3dUrl: string;
  finishedImageUrl: string;
  youtubeUrl?: string;
  steps: ConstructionStep[];
  sourceProposalCode?: string;
  publishedAt: string;
}

export interface QuoteLineItem {
  id: string;
  name: string;
  spec: string;
  qty: number;
  unitPrice: number;
}

export interface QuoteProject {
  id: string;
  code: string;
  customerName: string;
  contact: string;
  region: string;
  category: WorkCategory;
  projectTitle: string;
  dimensionsNote: string;
  budgetNote: string;
  desiredSchedule: string;
  requestDetails: string;
  referenceImageUrl?: string;
  status: QuoteStatus;
  createdAt: string;
  render3dUrl?: string;
  proposalSummary?: string;
  woodSpecies?: string;
  estimatedDuration?: string;
  validUntil?: string;
  lineItems: QuoteLineItem[];
  clientReplyNote?: string;
  clientRepliedAt?: string;
  steps: ConstructionStep[];
  finishedImageUrl?: string;
  youtubeUrl?: string;
  publishedWorkId?: string;
}

export interface Database {
  works: WorkItem[];
  quotes: QuoteProject[];
}

export const STATUS_LABELS: Record<QuoteStatus, string> = {
  new: "신규 접수",
  proposed: "견적·3D 발송",
  accepted: "고객 수락",
  building: "시공 진행 중",
  completed: "시공 완료",
};

export const WORK_CATEGORIES: WorkCategory[] = [
  "실내 목공",
  "맞춤 가구",
  "학원 작업물",
  "호주 현장",
];
