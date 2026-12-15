import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { glossary } from "@/lib/content";
import { meta, PageHeader } from "@/components/site/Layout";

export const Route = createFileRoute("/glossary")({
  head: () => meta("واژه‌نامه", "واژه‌نامهٔ اصطلاحات پایهٔ آبزی‌پروری به فارسی و لاتین."),
  component: Glossary,
});

function Glossary() {
  const [q, setQ] = useState("");
  const t = q.trim().toLowerCase();
  const list = glossary.filter((g) => !t || (g.term + (g.latin ?? "") + g.def).toLowerCase().includes(t));
  return (
    <div>
      <PageHeader eyebrow="مرجع" title="واژه‌نامه" />
      <label htmlFor="gq" className="mt-6 block text-sm font-semibold">جست‌وجوی واژه</label>
      <input id="gq" type="search" value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 h-10 w-full rounded-sm border bg-card px-3 sm:max-w-md" />
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">{list.length.toLocaleString("fa-IR")} واژه</p>
      <dl className="mt-3 divide-y border-y">
        {list.map((g) => (
          <div key={g.term} className="grid gap-1 py-3 sm:grid-cols-[14rem_1fr]">
            <dt className="font-bold text-ink">{g.term}{g.latin && <span className="ms-2 text-xs font-normal text-muted-foreground" dir="ltr" lang="en">{g.latin}</span>}</dt>
            <dd>{g.def}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
