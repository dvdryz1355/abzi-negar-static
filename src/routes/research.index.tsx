import { sitePath } from "@/lib/site";
import { createFileRoute, Link } from "@tanstack/react-router";
import { articles } from "@/lib/content";
import { meta, PageHeader } from "@/components/site/Layout";
import { StatusBadge } from "@/components/site/Verification";

type S = { q?: string | undefined; category?: string | undefined };

export const Route = createFileRoute("/research/")({
  validateSearch: (s: Record<string, unknown>): S => ({
    q: typeof s["q"] === "string" && s["q"] ? s["q"] : undefined,
    category: typeof s["category"] === "string" && s["category"] ? s["category"] : undefined,
  }),
  head: () => meta("پژوهش", "مقالات و یادداشت‌های پژوهشی آبزی‌نگر با منبع و وضعیت راستی‌آزمایی."),
  component: Research,
});

function Research() {
  const { q = "", category = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const cats = [...new Set(articles.map((a) => a.category))];
  const list = articles.filter((a) => (!category || a.category === category) && (!q || (a.title + a.excerpt + a.body.join(" ")).includes(q)));

  return (
    <div>
      <PageHeader eyebrow="پژوهش" title="مقالات و یادداشت‌ها" />
      <div className="mt-6">
        <label htmlFor="rq" className="block text-sm font-semibold">جست‌وجو در مقالات</label>
        <input id="rq" type="search" value={q} onChange={(e) => navigate({ search: (p) => ({ ...p, q: e.target.value }), replace: true })} className="mt-1 h-10 w-full rounded-sm border bg-card px-3 sm:max-w-md" />
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="فیلتر دسته">
        {["", ...cats].map((c) => (
          <button key={c || "all"} aria-pressed={category === c} onClick={() => navigate({ search: (p) => ({ ...p, category: c }) })}
            className={`min-h-11 rounded-sm border px-3 text-sm ${category === c ? "border-primary bg-primary text-primary-foreground" : "bg-card"}`}>
            {c || "همه"}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">{list.length.toLocaleString("fa-IR")} نتیجه</p>
      <ul className="mt-3 divide-y border-y">
        {list.map((a) => (
          <li key={a.slug} className="py-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><StatusBadge status={a.status} /> {a.category}</div>
            <h2 className="mt-1 text-xl">{a.href ? <a href={sitePath(a.href)} className="hover:text-primary">{a.title}</a> : <Link to="/research/$slug/" params={{ slug: a.slug }} className="hover:text-primary">{a.title}</Link>}</h2>
            <p className="text-sm text-muted-foreground">{a.excerpt}</p>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="mt-6">نتیجه‌ای یافت نشد.</p>}
    </div>
  );
}
