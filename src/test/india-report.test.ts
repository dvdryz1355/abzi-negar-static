import { describe, it, expect } from "vitest";
import { articles, indiaReportBlocks } from "@/lib/content";

describe("India report evidence and catalogue", () => {
  it("does not label the supplied claims independently verified", () => {
    expect(articles.find(a => a.slug === "ai-iot-india-shrimp-farms")?.status).toBe("pending");
  });
  it("preserves the supplied comparative survival and FCR figures", () => {
    const comparison = indiaReportBlocks.find(b => b.type === "table" && b.rows.length === 5);
    if (comparison?.type !== "table") throw new Error("Missing comparison");
    expect(comparison.rows[1]?.slice(1, 3)).toEqual(["۵۵٪ تا ۶۰٪ (میانگین سنتی)", "ارتقا به حدود ۸۵٪"]);
    expect(comparison.rows[2]?.slice(1, 3)).toEqual(["بالاتر از ۱.۵ تا ۱.۸ (پرت بالا)", "کاهش چشمگیر به زیر ۱.۳"]);
  });
});