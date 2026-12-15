import { pageUrl } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Printer, Share2 } from "lucide-react";
import { omarsaAbout, omarsaReferences, omarsaReportMeta, omarsaSections, type ReportTable } from "@/lib/omarsa-report";
import { PageHeader } from "@/components/site/Layout";
import { StatusBadge } from "@/components/site/Verification";
import { Button } from "@/components/ui/button";

const PATH = "/companies/omarsa";

export const Route = createFileRoute("/companies_/omarsa")({
  head: () => ({
    meta: [
      { title: `${omarsaReportMeta.title} | آبزی‌نگر` },
      { name: "description", content: omarsaReportMeta.seoDescription },
      { property: "og:title", content: omarsaReportMeta.title },
      { property: "og:description", content: omarsaReportMeta.seoDescription },
      { property: "og:type", content: "article" },
      { property: "og:url", content: pageUrl(PATH) },
    ],
    links: [{ rel: "canonical", href: pageUrl(PATH) }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: omarsaReportMeta.title, description: omarsaReportMeta.seoDescription,
        datePublished: omarsaReportMeta.reportDate, dateModified: omarsaReportMeta.reportDate, inLanguage: "fa",
        author: { "@type": "Organization", name: "آبزی‌نگر" },
        publisher: { "@type": "Organization", name: "آبزی‌نگر" },
        mainEntityOfPage: pageUrl(PATH),
      }),
    }],
  }),
  component: OmarsaReport,
});

function Table({ table }: { table: ReportTable }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-md border">
      <table className="w-full min-w-[36rem] text-sm">
        <thead className="bg-muted"><tr>{table.head.map((h) => <th key={h} scope="col" className="p-3 text-start align-top font-semibold">{h}</th>)}</tr></thead>
        <tbody>{table.rows.map((row, i) => <tr key={i} className="border-t align-top">{row.map((cell, j) => j === 0 ? <th key={j} scope="row" className="p-3 text-start font-semibold">{cell}</th> : <td key={j} className="p-3">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function OmarsaReport() {
  const [notice, setNotice] = useState("");
  const url = pageUrl(PATH);
  async function copyLink() {
    try { await navigator.clipboard.writeText(url); setNotice("پیوند پرونده کپی شد."); }
    catch { setNotice("کپی خودکار ممکن نشد؛ نشانی را از نوار مرورگر کپی کنید."); }
  }
  async function share() {
    if (navigator.share) { try { await navigator.share({ title: omarsaReportMeta.title, url }); } catch { /* cancelled */ } }
    else void copyLink();
  }
  const dateFa = new Date(omarsaReportMeta.reportDate + "T00:00:00Z").toLocaleDateString("fa-IR", { timeZone: "UTC" });
  return (
    <article className="space-y-10">
      <header className="space-y-4">
        <p className="eyebrow"><Link to="/companies/" className="text-primary underline">شرکت‌ها</Link> ← پرونده تخصصی</p>
        <PageHeader title={omarsaReportMeta.title}>{omarsaReportMeta.subtitle}</PageHeader>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>تاریخ گزارش: <time dateTime={omarsaReportMeta.reportDate}>{dateFa}</time></span>
          <span>آخرین به‌روزرسانی: <time dateTime={omarsaReportMeta.reportDate}>{dateFa}</time></span>
          <StatusBadge status="company" />
          <StatusBadge status="historical" />
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button variant="outline" size="sm" onClick={share}><Share2 />اشتراک‌گذاری</Button>
          <Button variant="outline" size="sm" onClick={copyLink}><Copy />کپی پیوند</Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}><Printer />چاپ پرونده</Button>
        </div>
        <p role="status" className="text-sm text-muted-foreground">{notice}</p>
      </header>

      <section aria-label="درباره این گزارش" className="rounded-md border-s-4 border-primary bg-card p-4">
        <h2 className="text-xl">درباره این گزارش</h2>
        {omarsaAbout.map((p) => <p key={p.slice(0, 24)} className="mt-2 text-sm">{p}</p>)}
      </section>

      <nav aria-label="فهرست مطالب" className="rounded-md border bg-card p-4 print:hidden">
        <h2 className="text-lg">فهرست مطالب</h2>
        <ol className="mt-2 list-decimal space-y-1 ps-6 text-sm">
          {omarsaSections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-primary underline underline-offset-4">{s.title}</a></li>)}
          <li><a href="#references" className="text-primary underline underline-offset-4">۱۶. منابع و مراجع</a></li>
        </ol>
      </nav>

      {omarsaSections.map((s) => (
        <section key={s.id} id={s.id} className="scroll-mt-24">
          <h2 className="text-2xl">{s.title}</h2>
          {s.paragraphs?.map((p) => <p key={p.slice(0, 24)} className="mt-3">{p}</p>)}
          {s.tables?.map((t, i) => <Table key={i} table={t} />)}
          {s.notes && s.id === "s15"
            ? <ul className="mt-3 list-disc space-y-1 ps-6">{s.notes.map((n) => <li key={n.slice(0, 24)}>{n}</li>)}</ul>
            : s.notes?.map((n) => <p key={n.slice(0, 24)} className="mt-3 text-sm text-muted-foreground">{n}</p>)}
          {s.unavailable && <p role="note" className="mt-4 border-s-4 border-pending ps-4 text-sm"><strong>اطلاعات در دسترس نیست:</strong> {s.unavailable}</p>}
        </section>
      ))}

      <section id="references" className="scroll-mt-24 border-t pt-6">
        <h2 className="text-2xl">۱۶. منابع و مراجع</h2>
        <ol className="mt-3 list-decimal space-y-2 ps-6 text-sm">
          {omarsaReferences.map((r) => (
            <li key={r.url}>
              {r.label}:{" "}
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="break-all text-primary underline" dir="ltr">{r.url}<span className="sr-only"> (در پنجرهٔ جدید)</span></a>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
