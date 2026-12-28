import { sitePath } from "@/lib/site";
import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { atlasQuery } from "@/content/atlas";
import { filterAtlas, statusLabel, type AtlasRecord, type RecordKind } from "@/lib/content";
import { PageHeader } from "./Layout";
import { StatusBadge, VerificationPanel } from "./Verification";
import { Button } from "@/components/ui/button";

export function RecordLink({ record }: { record: AtlasRecord }) {
  if (record.href) return <a href={sitePath(record.href)}>{record.title}</a>;
  if (record.kind === "farm") return <Link to="/farms/$slug/" params={{ slug: record.slug }}>{record.title}</Link>;
  return <Link to="/records/$slug/" params={{ slug: record.slug }}>{record.title}</Link>;
}
export function RecordCard({ record }: { record: AtlasRecord }) {
  return <li className="rounded-md border bg-card p-5"><StatusBadge status={record.status} /><h2 className="mt-3 text-xl"><RecordLink record={record} /></h2><p className="mt-1 text-sm text-muted-foreground">{record.country}</p><p className="mt-3 line-clamp-3 text-sm">{record.body}</p>{record.reviewedAt && <p className="mt-3 text-xs text-muted-foreground">آخرین بررسی: {new Date(record.reviewedAt).toLocaleDateString("fa-IR", { timeZone: "UTC" })}</p>}</li>;
}
export function AtlasList({ kind, title }: { kind: RecordKind; title: string }) {
  const { data } = useSuspenseQuery(atlasQuery);
  const [filters, setFilters] = useState({ q: "", country: "", status: "", organization: "", species: "", system: "" });
  const records = data.filter(r => r.kind === kind);
  const list = filterAtlas(records, filters);
  const selectors = [
    { key: "country", label: "کشور", values: [...new Set(records.map(r => r.country).filter(Boolean))].map(v => ({ value: v, label: v })) },
    { key: "status", label: "وضعیت اطلاعات", values: [...new Set(records.map(r => r.status))].map(v => ({ value: v, label: statusLabel[v] })) },
    ...(kind === "farm" ? [
      { key: "organization", label: "شرکت مرتبط", values: data.filter(r => r.kind === "organization").map(r => ({ value: r.id, label: r.title })) },
      { key: "species", label: "گونه", values: [...new Set(records.map(r => r.metadata.species).filter((v): v is string => Boolean(v)))].map(v => ({ value: v, label: v })) },
      { key: "system", label: "سیستم پرورش", values: [...new Set(records.map(r => r.metadata.system).filter((v): v is string => Boolean(v)))].map(v => ({ value: v, label: v })) },
    ] : []),
  ];
  return <div><PageHeader eyebrow="اطلس پژوهشی" title={title} /><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><label className="text-sm">جست‌وجو<input type="search" value={filters.q} onChange={e => setFilters({ ...filters, q: e.target.value })} className="mt-1 h-11 w-full rounded-sm border bg-card px-3" /></label>{selectors.map(s => <label key={s.key} className="text-sm">{s.label}<select className="mt-1 h-11 w-full rounded-sm border bg-card px-2" value={filters[s.key as keyof typeof filters]} onChange={e => setFilters({ ...filters, [s.key]: e.target.value })}><option value="">همه</option>{s.values.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}</select></label>)}</div><div className="mt-4 flex items-center justify-between"><p aria-live="polite" className="text-sm text-muted-foreground">{list.length.toLocaleString("fa-IR")} پرونده</p><Button variant="ghost" onClick={() => setFilters({ q: "", country: "", status: "", organization: "", species: "", system: "" })}>پاک‌کردن فیلترها</Button></div><ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(r => <RecordCard key={r.id} record={r} />)}</ul>{!list.length && <p className="mt-8 border-y py-6">پروندهٔ منتشرشده‌ای با این شرایط موجود نیست.</p>}</div>;
}
export function SourceLinks({ ids, records }: { ids: string[]; records: AtlasRecord[] }) {
  return <section className="border-t pt-5"><h2 className="text-xl">منابع قابل بررسی</h2><ul className="mt-3 space-y-4">{ids.map(id => { const s = records.find(r => r.id === id); if (!s) return null; return <li key={id}><RecordLink record={s} />{s.metadata.url && <a href={s.metadata.url} target="_blank" rel="noopener noreferrer" className="mt-1 block break-all text-sm text-primary underline" dir="ltr">{s.metadata.url}<span className="sr-only"> (در پنجرهٔ جدید)</span></a>}<p className="text-xs text-muted-foreground">{s.metadata.publisher} · {s.metadata.sourceType} {s.metadata.publishedAt}</p><p className="mt-1 text-xs">{s.body}</p></li>; })}</ul></section>;
}
export function AtlasDetail({ record, records }: { record: AtlasRecord; records: AtlasRecord[] }) {
  const org = records.find(r => r.id === record.organizationId);
  return <article className="space-y-8"><PageHeader eyebrow={record.country || "پرونده پژوهشی"} title={record.title}>{record.body}</PageHeader><VerificationPanel status={record.status} />{record.reviewedAt && <p className="text-sm text-muted-foreground">آخرین بررسی منابع: {new Date(record.reviewedAt).toLocaleDateString("fa-IR", { timeZone: "UTC" })}؛ این تاریخ به معنی تأیید وضعیت جاری نیست.</p>}{org && <p>شرکت مرتبط: <RecordLink record={org} /></p>}{record.metadata.url && <a href={record.metadata.url} target="_blank" rel="noopener noreferrer" className="break-all text-primary underline" dir="ltr">{record.metadata.url}</a>}{record.metadata.facts && <section><h2 className="text-2xl">اطلاعات و منشأ داده‌ها</h2><dl className="mt-3 divide-y border-y">{record.metadata.facts.map(f => { const source = records.find(s => s.id === f.sourceId); return <div key={f.label} className="grid gap-3 py-4 md:grid-cols-[16rem_1fr]"><dt className="font-semibold">{f.label}</dt><dd><p dir="auto">{f.value ?? "داده عمومی معتبر یافت نشده"}</p><div className="mt-2"><StatusBadge status={f.status} /></div>{f.year && <p className="mt-1 text-xs">سال مرجع: {f.year.toLocaleString("fa-IR", { useGrouping: false })}</p>}{source && <p className="mt-1 text-xs text-primary"><RecordLink record={source} /></p>}<p className="mt-1 text-xs text-muted-foreground">{f.limitation}</p></dd></div>; })}</dl></section>}{record.metadata.certificates && <section><h2 className="text-2xl">گواهی‌ها و استانداردهای اعلام‌شده</h2><ul className="mt-4 grid gap-3 sm:grid-cols-2">{record.metadata.certificates.map(c => <li key={c.standard} className="rounded-md border bg-card p-4"><h3 className="text-lg" dir="ltr">{c.standard}</h3><StatusBadge status={c.status} /><p className="mt-2 text-sm">{c.notes}</p><p className="mt-2 text-xs">صادرکننده: {c.issuer} · صدور: {c.issuedAt ?? "نیازمند بررسی"} · انقضا: {c.expiresAt ?? "نیازمند بررسی"}</p><a href={c.evidenceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-primary underline">صفحهٔ اعلام شرکت</a></li>)}</ul></section>}{record.kind === "farm" && <section><h2 className="text-2xl">شاخص‌های عملکرد</h2><p className="mt-3 border-y py-6">برای ترسیم نمودار تولید، نرخ بقا، FCR، انرژی یا هزینه، داده معتبر کافی در دسترس نیست.</p></section>}{record.kind === "organization" && <section><h2 className="text-2xl">مزارع با پروندهٔ مستقل</h2><ul className="mt-3">{records.filter(r => r.kind === "farm" && r.organizationId === record.id).map(r => <li key={r.id}><RecordLink record={r} /></li>)}</ul></section>}{record.metadata.method && <section><h2 className="text-xl">روش پژوهش</h2><p className="mt-2">{record.metadata.method}</p></section>}{record.metadata.mediaLicense && <p className="border-s-4 border-pending ps-4">وضعیت رسانه و مجوز: {record.metadata.mediaLicense}</p>}{record.metadata.limitations && <p className="border-s-4 border-pending ps-4">محدودیت‌ها: {record.metadata.limitations}</p>}<SourceLinks ids={record.sourceIds} records={records} /><Link to="/contact/" className="text-primary underline">ارائهٔ اطلاعات یا درخواست اصلاح</Link></article>;
}