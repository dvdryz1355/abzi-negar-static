import { pageUrl, sitePath } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Download, Maximize2, Printer, Share2, X } from "lucide-react";
import hero from "@/assets/hero-ponds.webp";
import {
  aiSection, articleMeta, economicsIntro, economicsTable, geographyIntro, geographyTable,
  infographic, references, strategicNote, systemsIntro, systemsTable, toc, type Table,
} from "@/lib/article-global-shrimp";
import { imageCredits } from "@/lib/content";
import { meta, PageHeader } from "@/components/site/Layout";
import { StatusBadge } from "@/components/site/Verification";
import { Button } from "@/components/ui/button";

const PATH = "/analysis/global-shrimp-farming-analysis";

export const Route = createFileRoute("/analysis/global-shrimp-farming-analysis")({
  head: () => ({
    meta: [
      { title: `${articleMeta.seoTitle} | آبزی‌نگر` },
      { name: "description", content: articleMeta.seoDescription },
      { property: "og:title", content: articleMeta.seoTitle },
      { property: "og:description", content: articleMeta.seoDescription },
      { property: "og:type", content: "article" },
      { property: "og:url", content: pageUrl(PATH) },
    ],
    links: [{ rel: "canonical", href: pageUrl(PATH) }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: articleMeta.title, description: articleMeta.seoDescription,
        datePublished: articleMeta.publishedAt, inLanguage: "fa",
        author: { "@type": "Organization", name: articleMeta.publisher },
        publisher: { "@type": "Organization", name: articleMeta.publisher },
        mainEntityOfPage: pageUrl(PATH),
      }),
    }],
  }),
  component: AnalysisArticle,
});

function DataTable({ table }: { table: Table }) {
  return (
    <div className="mt-4 overflow-x-auto rounded-md border">
      <table className="w-full min-w-[52rem] text-sm">
        {table.caption && <caption className="sr-only">{table.caption}</caption>}
        <thead className="bg-muted"><tr>{table.head.map((h) => <th key={h} scope="col" className="p-3 text-start align-top font-semibold">{h}</th>)}</tr></thead>
        <tbody>{table.rows.map((row, i) => <tr key={i} className="border-t align-top">{row.map((cell, j) => j === 0 ? <th key={j} scope="row" className="p-3 text-start font-semibold">{cell}</th> : <td key={j} className="p-3">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function AnalysisArticle() {
  const [zoom, setZoom] = useState(false);
  const [notice, setNotice] = useState("");
  const url = pageUrl(PATH);
  async function copyLink() {
    try { await navigator.clipboard.writeText(url); setNotice("پیوند مقاله کپی شد."); }
    catch { setNotice("کپی خودکار ممکن نشد؛ نشانی را از نوار مرورگر کپی کنید."); }
  }
  async function share() {
    if (navigator.share) { try { await navigator.share({ title: articleMeta.title, url }); } catch { /* cancelled */ } }
    else void copyLink();
  }
  return (
    <article className="space-y-10">
      <header className="space-y-4">
        <p className="eyebrow"><Link to="/research/" search={{ q: "", category: "" }} className="text-primary underline">تحلیل‌ها</Link> ← {articleMeta.category}</p>
        <PageHeader title={articleMeta.title}>{articleMeta.subtitle}</PageHeader>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>ناشر: {articleMeta.publisher}</span>
          <time dateTime={articleMeta.publishedAt}>{new Date(articleMeta.publishedAt + "T00:00:00Z").toLocaleDateString("fa-IR", { timeZone: "UTC" })}</time>
          <span>زمان تقریبی مطالعه: {articleMeta.readingMinutes.toLocaleString("fa-IR")} دقیقه</span>
          <StatusBadge status="analysis" />
        </div>
        <figure>
          <img src={hero} width={1600} height={912} alt="نمای هوایی استخرهای بزرگ پرورش میگو (تصویرسازی هوش مصنوعی؛ تصویر واقعی هیچ مزرعهٔ مشخصی نیست)" className="aspect-video w-full rounded-md object-cover" />
          <figcaption className="mt-2 text-xs text-muted-foreground">{imageCredits.hero.text}</figcaption>
        </figure>
        <div className="flex flex-wrap gap-2 print:hidden">
          <Button variant="outline" size="sm" onClick={share}><Share2 />اشتراک‌گذاری</Button>
          <Button variant="outline" size="sm" onClick={copyLink}><Copy />کپی پیوند</Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}><Printer />چاپ مقاله</Button>
        </div>
        <p role="status" className="text-sm text-muted-foreground">{notice}</p>
      </header>

      <div role="note" className="rounded-md border-s-4 border-primary bg-card p-4 font-semibold">{strategicNote}</div>

      <nav aria-label="فهرست مطالب" className="rounded-md border bg-card p-4 print:hidden">
        <h2 className="text-lg">فهرست مطالب</h2>
        <ol className="mt-2 list-decimal space-y-1 ps-6">
          {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-primary underline underline-offset-4">{t.label}</a></li>)}
        </ol>
      </nav>

      <section id="geography" className="scroll-mt-24">
        <h2 className="text-2xl">۱. جغرافیای تولید: غول‌های آبزی‌پروری میگو در جهان</h2>
        <p className="mt-3">{geographyIntro}</p>
        <DataTable table={geographyTable} />
      </section>

      <section id="systems" className="scroll-mt-24">
        <h2 className="text-2xl">۲. کالبدشکافی فنی روش‌های تولید: از سنتی تا فوق‌متراکم</h2>
        <p className="mt-3">{systemsIntro}</p>
        <DataTable table={systemsTable} />
      </section>

      <section id="economics" className="scroll-mt-24">
        <h2 className="text-2xl">۳. ماتریس مقایسه فنی-اقتصادی سیستم‌های پرورش میگو (FCR، تجهیزات و بقا)</h2>
        <p className="mt-3">{economicsIntro}</p>
        <DataTable table={economicsTable} />
      </section>

      <section id="ai-iot" className="scroll-mt-24">
        <h2 className="text-2xl">۴. دستاوردهای پیاده‌سازی هوش مصنوعی و اینترنت اشیاء در مزارع</h2>
        <p className="mt-3">{aiSection}</p>
      </section>

      <section id="infographic" className="scroll-mt-24 rounded-md border bg-card p-4 sm:p-6">
        <h2 className="text-2xl">{infographic.title}</h2>
        <p className="mt-1 text-muted-foreground">{infographic.subtitle}</p>
        <figure className="mt-4">
          <button type="button" onClick={() => setZoom(true)} aria-label="بزرگ‌نمایی و مشاهده تمام‌صفحه اینفوگرافیک" className="block w-full cursor-zoom-in">
            <img src={sitePath("/media/shrimp-farming-systems-comparison-infographic.webp")} alt={infographic.alt} title={infographic.imageTitle} loading="lazy" className="h-auto w-full rounded-sm border" />
          </button>
          <figcaption className="mt-3 text-sm">{infographic.caption}</figcaption>
          {zoom && (
            <div role="dialog" aria-modal="true" aria-label={infographic.imageTitle} className="fixed inset-0 z-50 overflow-auto bg-background/95 p-4 sm:p-8" onClick={() => setZoom(false)}>
              <div className="sticky top-0 z-10 flex justify-end">
                <Button variant="outline" size="sm" aria-label="بستن نمای تمام‌صفحه" onClick={() => setZoom(false)}><X />بستن</Button>
              </div>
              <img src={sitePath("/media/shrimp-farming-systems-comparison-infographic.webp")} alt={infographic.alt} className="mx-auto mt-2 h-auto w-full max-w-none cursor-zoom-out sm:w-[160%] sm:max-w-[1400px]" onClick={(e) => { e.stopPropagation(); setZoom(false); }} />
            </div>
          )}
        </figure>
        <div className="mt-3 flex flex-wrap gap-2 print:hidden">
          <Button variant="outline" size="sm" onClick={() => setZoom(true)}><Maximize2 />بزرگ‌نمایی و تمام‌صفحه</Button>
          <Button variant="outline" size="sm" asChild><a href={sitePath("/media/shrimp-farming-systems-comparison-infographic.webp")} download="shrimp-farming-systems-comparison-infographic.webp"><Download />دانلود اینفوگرافیک — آبزی‌نگر</a></Button>
        </div>
        <p role="note" className="mt-4 border-s-4 border-pending ps-4 text-sm">{infographic.editorialNote}</p>
      </section>

      <section id="conclusion" className="scroll-mt-24">
        <h2 className="text-2xl">۵. جمع‌بندی راهبردی و نتیجه‌گیری</h2>
        <p className="mt-3">یادداشت تحریریه: ارقام این مقاله برآوردهای مقایسه‌ای از منابع نام‌برده‌شده‌اند و داده قطعی محسوب نمی‌شوند؛ پیش از هر استفاده تصمیم‌گیری، با منابع اولیه تطبیق داده شوند. محدودیت داده‌ها و روش بررسی در صفحهٔ روش‌شناسی آبزی‌نگر شرح داده شده است.</p>
        <Link to="/methodology/" className="mt-3 inline-block text-primary underline">روش‌شناسی و شفافیت آبزی‌نگر</Link>
      </section>

      <section id="references" className="scroll-mt-24 border-t pt-6">
        <h2 className="text-2xl">منابع و مراجع</h2>
        <ol className="mt-3 list-decimal space-y-2 ps-6 text-sm" dir="ltr">
          {references.map((r) => <li key={r} className="text-start">{r}</li>)}
        </ol>
        <p className="mt-3 text-xs text-muted-foreground">پیوند مستقیم این منابع در اختیار نیست؛ بنابراین به‌صورت لینک فعال نمایش داده نشده‌اند.</p>
      </section>
    </article>
  );
}
