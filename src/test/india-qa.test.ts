import { describe, it, expect } from "vitest";
import { indiaEvidence, validateIndiaAnswer } from "@/lib/india-qa";

describe("report-only citations", () => {
  it("accepts only quotations present in the referenced report block", () => {
    const source = indiaEvidence.find(e => e.text.includes("ShrimpTalk"));
    if (!source) throw new Error("Missing report evidence");
    const result = validateIndiaAnswer({ answer: "طبق گزارش", notInReport: false, citations: [{ id: source.id, quote: "ShrimpTalk" }] });
    expect(result.citations).toEqual([{ id: source.id, quote: "ShrimpTalk" }]);
  });
  it("rejects an invented quotation or source", () => {
    expect(() => validateIndiaAnswer({ answer: "invented", notInReport: false, citations: [{ id: "R999", quote: "guaranteed return" }] })).toThrow();
  });
  it("does not fabricate an answer when the report lacks information", () => {
    expect(validateIndiaAnswer({ answer: "fictional", citations: [], notInReport: true })).toEqual({ answer: "اطلاعات لازم برای پاسخ به این پرسش در گزارش ارائه نشده است.", citations: [], notInReport: true });
  });
});