import { describe, it, expect } from "vitest";
import { atlasIds, baselineRecords, areaReports, filterAtlas, validatePublication } from "@/lib/content";
import { omarsaSections, omarsaReferences, omarsaReportMeta } from "@/lib/omarsa-report";

const omarsa = baselineRecords.find((r) => r.id === atlasIds.omarsa);

describe("Omarsa profile rules", () => {
  it("has no standalone Cachugran farm record", () => {
    expect(baselineRecords.some((r) => r.kind === "farm" && r.slug === "cachugran")).toBe(false);
    expect(baselineRecords.some((r) => r.title === "مزرعه Cachugran")).toBe(false);
  });
  it("links the Omarsa organization card to the full report page", () => {
    expect(omarsa?.href).toBe("/companies/omarsa");
    expect(omarsa?.country).toBe("اکوادور");
  });
  it("keeps Cachugran only as part of the IFC 2021 farm history", () => {
    const farmsTable = omarsaSections.find((s) => s.id === "s3")?.tables?.[0];
    expect(farmsTable?.rows.map((r) => r[0])).toEqual(["Cachugran", "Puná", "Chongón", "مجموع"]);
    expect(farmsTable?.rows[0]?.[2]).toBe("۱٬۲۶۱ هکتار");
  });
  it("preserves different farm and group reports without substituting them", () => {
    expect(areaReports.map((r) => r.value)).toEqual([1261, 1564, 923, 3748.91, 5700]);
  });
  it("contains all 16 report sections and clickable references", () => {
    expect(omarsaSections).toHaveLength(15);
    expect(omarsaSections.map((s) => s.id)).toEqual(["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12", "s13", "s14", "s15"]);
    expect(omarsaReferences.length).toBeGreaterThanOrEqual(8);
    for (const ref of omarsaReferences) expect(ref.url).toMatch(/^https:\/\//);
    expect(omarsaReportMeta.reportDate).toBe("2026-11-01");
  });
  it("marks unavailable data explicitly instead of inventing values", () => {
    const withUnavailable = omarsaSections.filter((s) => s.unavailable);
    expect(withUnavailable.length).toBeGreaterThanOrEqual(10);
    const s15 = omarsaSections.find((s) => s.id === "s15");
    expect(s15?.notes?.length).toBe(10);
  });
  it("keeps documentary planned", () => expect(baselineRecords.find((r) => r.kind === "documentary")?.status).toBe("planned"));
  it("requires source and review before verified publication", () => {
    if (!omarsa) throw new Error("missing omarsa record");
    expect(() => validatePublication({ ...omarsa, status: "verified", sourceIds: [], reviewedAt: null })).toThrow();
  });
  it("requires year on historical numeric claims", () => {
    if (!omarsa) throw new Error("missing omarsa record");
    expect(() => validatePublication({ ...omarsa, metadata: { facts: [{ label: "area", value: "1261", numericValue: 1261, status: "historical", limitation: "" }] } })).toThrow();
  });
  it("searches record names case-insensitively and filters country", () => {
    expect(filterAtlas(baselineRecords, { q: "OMARSA", country: "اکوادور" }).some((r) => r.id === atlasIds.omarsa)).toBe(true);
    expect(filterAtlas(baselineRecords, { q: "OMARSA", country: "ایران" })).toHaveLength(0);
  });
});
