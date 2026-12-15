import { createFileRoute, Link } from "@tanstack/react-router";
import { atlasQuery } from "@/content/atlas";
import { AtlasList } from "@/components/site/Atlas";
import { regions } from "@/lib/content";
import { meta, PageHeader } from "@/components/site/Layout";
import { StatusBadge } from "@/components/site/Verification";

type S = { q?: string | undefined; province?: string | undefined };

export const Route = createFileRoute("/farms/")({
  validateSearch: (s: Record<string, unknown>): S => ({
    q: typeof s["q"] === "string" && s["q"] ? s["q"] : undefined,
    province: typeof s["province"] === "string" && s["province"] ? s["province"] : undefined,
  }),
  loader: ({context}) => context.queryClient.ensureQueryData(atlasQuery),
  head: () => meta("مزارع جهان", "فهرست مناطق آبزی‌پروری در صف مستندسازی، با وضعیت راستی‌آزمایی هر پروفایل."),
  component: Farms,
});

function Farms() {
  const { q = "", province = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const provinces = [...new Set(regions.map((r) => r.province))];
  const list = regions.filter((r) => (!province || r.province === province) && (!q || (r.name + r.summary).includes(q)));

  return (
    <div>
      <AtlasList kind="farm" title="مزارع جهان" />
      <section className="mt-8" aria-label="پرونده‌های ویژه">
        <h2 className="text-xl">پرونده‌های ویژه</h2>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <li className="rounded-md border bg-card p-5">
            <StatusBadge status="company" />
            <h3 className="mt-3 text-xl"><Link to="/companies/omarsa/" className="hover:text-primary">Omarsa | اکوادور</Link></h3>
            <p className="mt-3 text-sm">بررسی جامع یکی از مجموعه‌های بزرگ پرورش و فرآوری میگوی اکوادور؛ شامل تاریخچه، مزارع، زیرساخت‌ها، فناوری تولید، فرآوری و پروژه‌های توسعه.</p>
          </li>
        </ul>
      </section>
      <section className="mt-12 border-t pt-8">
      <h2 className="text-2xl">پروفایل‌های منطقه‌ای</h2>
      <p className="mt-2 text-muted-foreground">این فهرست جداگانه، مناطق ایران را نشان می‌دهد که برای مستندسازی آینده در نظر گرفته شده‌اند.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_14rem]">
        <div>
          <label htmlFor="fq" className="block text-sm font-semibold">جست‌وجوی مناطق</label>
          <input id="fq" value={q} onChange={(e) => navigate({ search: (p) => ({ ...p, q: e.target.value }), replace: true })} className="mt-1 h-10 w-full rounded-sm border bg-card px-3" placeholder="نام منطقه…" />
        </div>
        <div>
          <label htmlFor="fp" className="block text-sm font-semibold">استان</label>
          <select id="fp" value={province} onChange={(e) => navigate({ search: (p) => ({ ...p, province: e.target.value }) })} className="mt-1 h-10 w-full rounded-sm border bg-card px-2">
            <option value="">همه</option>
            {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">{list.length.toLocaleString("fa-IR")} نتیجه</p>
      <ul className="mt-3 grid gap-4 sm:grid-cols-2">
        {list.map((r) => (
          <li key={r.slug} className="rounded-md border bg-card p-4">
            <StatusBadge status={r.status} />
            <h2 className="mt-2 text-xl"><Link to="/farms/$slug/" params={{ slug: r.slug }} className="hover:text-primary">{r.name}</Link></h2>
            <p className="text-sm text-muted-foreground">{r.summary}</p>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="mt-6">نتیجه‌ای یافت نشد.</p>}
      </section>
    </div>
  );
}
