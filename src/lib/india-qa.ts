import { indiaReportBlocks, normalizePersian } from "@/lib/content";

export const indiaEvidence = indiaReportBlocks.map((block, index) => ({
  id: `R${index + 1}`,
  text: block.type === "paragraph" ? block.text : block.rows.map(row => row.join(" | ")).join("\n"),
}));

export type IndiaAnswer = { answer: string; citations: { id: string; quote: string }[]; notInReport: boolean };

export function validateIndiaAnswer(result: IndiaAnswer): IndiaAnswer {
  if (result.notInReport) return { answer: "اطلاعات لازم برای پاسخ به این پرسش در گزارش ارائه نشده است.", citations: [], notInReport: true };
  const citations = result.citations.filter(c => indiaEvidence.some(e => e.id === c.id && c.quote.trim().length > 0 && e.text.includes(c.quote.trim())));
  if (!citations.length) throw new Error("پاسخ دارای شاهد قابل تطبیق با متن گزارش نبود؛ پرسش را دقیق‌تر مطرح کنید.");
  return { answer: result.answer, citations, notInReport: false };
}
export type EvidenceMatch = (typeof indiaEvidence)[number];

const stopWords = new Set(["از", "با", "به", "در", "را", "تا", "چه", "که", "این", "آن", "و", "یا", "برای", "درباره", "چیست", "چگونه", "کدام", "است", "هست", "می", "شود", "بود", "آیا"]);
const evidenceText = indiaEvidence.map((block) => ({ block, text: normalizePersian(block.text) }));

export function findIndiaEvidence(query: string): EvidenceMatch[] {
  const phrase = normalizePersian(query).replace(/[^\p{L}\p{N}\s]/gu, "").trim();
  const terms = [...new Set(phrase.split(/\s+/).filter((term) => term.length > 1 && !stopWords.has(term)))];
  if (!terms.length) return [];
  return evidenceText
    .map(({ block, text }) => ({
      block,
      score: terms.filter((term) => text.includes(term)).length + (text.includes(phrase) ? terms.length : 0),
    }))
    .filter(({ score }) => score >= Math.ceil(terms.length / 2))
    .sort((left, right) => right.score - left.score)
    .slice(0, 5)
    .map(({ block }) => block);
}
