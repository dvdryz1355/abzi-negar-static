import { pageUrl, sitePath } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Copy, Download, Maximize2, Share2, X } from "lucide-react";
import { IndiaReportQuestions } from "@/components/site/IndiaReportQuestions";
import cover from "@/assets/india-smart-shrimp-farm.webp";
import { indiaArticleMeta as info, indiaReportBlocks, type IndiaReportBlock } from "@/lib/content";
import { PageHeader } from "@/components/site/Layout";
import { StatusBadge } from "@/components/site/Verification";
import { Button } from "@/components/ui/button";

const URL = pageUrl("/analysis/ai-iot-india-shrimp-farms");
const isSection = (text: string) => /^[۱-۶]\./.test(text);
const referencesIndex = indiaReportBlocks.findIndex(b => b.type === "paragraph" && b.text === "مراجع و منابع استنادشده");
const summary = indiaReportBlocks[2];
const body = indiaReportBlocks.slice(3, referencesIndex);
const references = indiaReportBlocks.slice(referencesIndex + 1);

export const Route = createFileRoute("/analysis/ai-iot-india-shrimp-farms")({
  head: () => ({
    meta: [
      { title: `${info.seoTitle} | آبزی‌نگر` },
      { name: "description", content: info.seoDescription },
      { property: "og:title", content: info.seoTitle },
      { property: "og:description", content: info.seoDescription },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "article:published_time", content: info.publishedAt },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "Article", headline: info.title,
      description: info.seoDescription, datePublished: info.publishedAt, inLanguage: "fa",
      publisher: { "@type": "Organization", name: "آبزی‌نگر" }, mainEntityOfPage: URL,
    }) }],
  }),
  component: IndiaCaseStudy,
});

function ReportBlock({ block, index }: { block: IndiaReportBlock; index: number }) {
  if (block.type === "table") {
    const [head, ...rows] = block.rows;
    return <div role="region" aria-label="جدول مقایسه عملکرد مزارع سنتی و هوشمند" tabIndex={0} className="overflow-x-auto border-y">
      <table className="w-full min-w-[46rem] text-sm">
        <caption className="sr-only">مقایسه عملکرد مزارع سنتی و هوشمند طبق گزارش ارسالی؛ ارقام در انتظار راستی‌آزمایی</caption>
        <thead className="bg-muted"><tr>{head?.map((cell, i) => <th key={i} scope="col" className="p-4 text-start align-top">{cell}</th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i} className="border-t align-top">{row.map((cell, j) => j === 0 ? <th key={j} scope="row" className="p-4 text-start">{cell}</th> : <td key={j} className="p-4">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>;
  }
  if (isSection(block.text)) return <h2 id={`section-${index}`} className="scroll-mt-6 border-t pt-8 font-bold text-2xl">{block.text}</h2>;
  if (/^[الفب]+\)/.test(block.text)) return <h3 className="text-xl font-bold">{block.text}</h3>;
  if (/^[•▫]/.test(block.text)) return <ul className="list-disc ps-6"><li>{block.text.replace(/^[•▫]\s*/, "")}</li></ul>;
  return <p>{block.text}</p>;
}

function IndiaCaseStudy() {
  const [notice, setNotice] = useState("");
  async function copyLink() {
    try { await navigator.clipboard.writeText(URL); setNotice("پیوند مقاله کپی شد."); }
    catch { setNotice("کپی خودکار ممکن نشد؛ نشانی مقاله را از نوار مرورگر کپی کنید."); }
  }
  async function share() {
    if (!navigator.share) { await copyLink(); return; }
    try { await navigator.share({ title: info.title, url: URL }); }
    catch (error) { if (!(error instanceof DOMException && error.name === "AbortError")) setNotice("اشتراک‌گذاری انجام نشد؛ از کپی پیوند استفاده کنید."); }
  }
  return <article dir="rtl" className="india-case-study mx-auto max-w-4xl space-y-8 text-start">
    <header className="space-y-5">
      <Link to="/research/" search={{ category: "تحلیل‌ها و مطالعات موردی" }} className="eyebrow underline">{info.category}</Link>
      <PageHeader title={info.title}>{info.subtitle}</PageHeader>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
        <span>کشور مورد مطالعه: {info.country}</span><span>{info.specialty}</span>
        <time dateTime={info.publishedAt}>تاریخ انتشار: {new Date(info.publishedAt + "T00:00:00Z").toLocaleDateString("fa-IR", { timeZone: "UTC" })}</time>
        <StatusBadge status="pending" />
      </div>
      <figure>
        <img src={cover} width={1536} height={1024} alt="تصویر مفهومی مزرعه مدرن پرورش میگو با غذاده خودکار خورشیدی، حسگر کیفیت آب و هواده‌ها؛ تولیدشده با هوش مصنوعی" className="h-auto w-full" />
        <figcaption className="mt-2 text-xs text-muted-foreground">{info.imageCredit}</figcaption>
      </figure>
      <div className="flex flex-wrap gap-2 print:hidden">
        <Button variant="outline" size="sm" onClick={share}><Share2 />اشتراک‌گذاری</Button>
        <Button variant="outline" size="sm" onClick={copyLink}><Copy />کپی پیوند</Button>
        <Button variant="outline" size="sm" asChild><a href={sitePath("/media/india-shrimp-ai-iot.pdf")} download="abzinegar-india-shrimp-ai-iot.pdf"><Download />دریافت نسخهٔ PDF</a></Button>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-muted-foreground">{notice}</p>
      <aside role="note" className="border-s-4 border-pending ps-4 text-sm">{info.evidenceNote}</aside>
    </header>

    <section aria-labelledby="summary-heading" className="space-y-3">
      <h2 id="summary-heading" className="text-2xl font-bold">خلاصه مدیریتی</h2>
      {summary?.type === "table" && <p>{summary.rows[0]?.[0]?.replace(/^خلاصه مدیریتی:\s*/, "")}</p>}
    </section>

    <section aria-labelledby="infographic-heading" className="space-y-4">
      <h2 id="infographic-heading" className="text-2xl font-bold">{info.infographicTitle}</h2>
      <Dialog.Root>
        <figure>
          <Dialog.Trigger asChild><Button variant="ghost" className="block h-auto w-full p-0 hover:bg-transparent cursor-zoom-in" aria-label="بزرگ‌نمایی اینفوگرافیک هند">
            <img src={sitePath("/media/india-shrimp-ai-iot-infographic.webp")} width={1072} height={1920} alt="اینفوگرافیک هوش مصنوعی و اینترنت اشیاء در مزارع میگوی هند؛ ابزارهای AquaExchange و Eruvaka، مقایسه عملکرد و مدل IoT-Fintech" loading="lazy" className="h-auto w-full" />
          </Button></Dialog.Trigger>
          <figcaption className="mt-3 text-xs text-muted-foreground">{info.infographicCredit}</figcaption>
        </figure>
        <Dialog.Trigger asChild><Button variant="outline" size="sm" className="print:hidden"><Maximize2 />مشاهده در اندازه بزرگ‌تر</Button></Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-background/95" />
          <Dialog.Content dir="rtl" aria-describedby={undefined} className="fixed inset-2 z-50 overflow-auto bg-background p-3 sm:inset-6 sm:p-6">
            <div className="sticky top-0 z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 bg-background py-2">
              <Dialog.Title className="min-w-0 text-lg font-bold">اینفوگرافیک مزارع هوشمند میگوی هند</Dialog.Title>
              <Dialog.Close asChild><Button variant="outline" size="icon" aria-label="بستن تصویر بزرگ"><X /></Button></Dialog.Close>
            </div>
            <img src={sitePath("/media/india-shrimp-ai-iot-infographic.webp")} width={1072} height={1920} alt="اینفوگرافیک اصلی مزارع هوشمند میگوی هند در اندازه بزرگ" className="mx-auto h-auto w-[1072px] max-w-none" />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>

    <nav aria-label="فهرست مطالب مقاله هند" className="border-y py-5 print:hidden">
      <h2 className="text-xl font-bold">فهرست مطالب</h2>
      <ul className="mt-3 space-y-2 text-sm">{body.map((b, i) => b.type === "paragraph" && isSection(b.text) ? <li key={i}><a href={`#section-${i}`} className="text-primary underline">{b.text}</a></li> : null)}</ul>
    </nav>
    <div className="space-y-5 leading-loose">
      <p className="text-sm text-muted-foreground">{indiaReportBlocks[0]?.type === "paragraph" ? indiaReportBlocks[0].text : ""}<br />{indiaReportBlocks[1]?.type === "paragraph" ? indiaReportBlocks[1].text : ""}</p>
      {body.map((block, index) => <ReportBlock key={index} block={block} index={index} />)}
    </div>

    <section id="references" className="space-y-4 border-t pt-8">
      <h2 className="text-2xl font-bold">مراجع و منابع استنادشده</h2>
      <ol dir="ltr" className="list-decimal space-y-4 ps-6 text-start text-sm">{references.map((b, i) => b.type === "paragraph" ? <li key={i}>{b.text}</li> : null)}</ol>
      <p className="text-sm text-muted-foreground">منابع عیناً از گزارش منتقل شده‌اند؛ پیوند مستقیم در فایل ارائه نشده است.</p>
    </section>
    <IndiaReportQuestions />
    <section className="space-y-4 border-t pt-8">
      <h2 className="text-2xl font-bold">مقالات مرتبط</h2>
      <Link to="/analysis/global-shrimp-farming-analysis/" className="block text-primary underline">چشم‌انداز جهانی پرورش میگو؛ از مزارع سنتی تا مزارع هوشمند و سیستم‌های فوق‌متراکم</Link>
      <Link to="/research/$slug/" params={{ slug: "why-verify-aquaculture-data" }} className="block text-primary underline">چرا داده‌های آبزی‌پروری باید راستی‌آزمایی شوند</Link>
      <Button asChild variant="outline"><Link to="/research/" search={{ category: "" }}>بازگشت به فهرست تحلیل‌ها</Link></Button>
    </section>
  </article>;
}