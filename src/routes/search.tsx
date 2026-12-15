import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { atlasQuery } from "@/content/atlas";
import { articles, filterAtlas, normalizePersian, recordKinds } from "@/lib/content";
import { RecordLink } from "@/components/site/Atlas";
import { meta, PageHeader } from "@/components/site/Layout";
import { StatusBadge } from "@/components/site/Verification";
export const Route = createFileRoute("/search")({ validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }), loader: ({ context }) => context.queryClient.ensureQueryData(atlasQuery), head: () => meta("جست‌وجوی اطلس", "جست‌وجو در پرونده مزارع، شرکت‌ها، منابع و تحلیل‌های آبزی‌نگر."), component: Search });
function Search() {
  const { q } = Route.useSearch(); const navigate = Route.useNavigate(); const { data } = useSuspenseQuery(atlasQuery);
  const records = filterAtlas(data, { q }); const notes = articles.filter(a => normalizePersian(a.title + a.excerpt + a.body.join(" ")).includes(normalizePersian(q)));
  return <div><PageHeader title="جست‌وجو در آبزی‌نگر" /><label className="mt-6 block">عبارت جست‌وجو<input type="search" value={q} onChange={e => navigate({ search: { q: e.target.value }, replace: true })} className="mt-1 h-11 w-full rounded-sm border bg-card px-3" /></label><p className="mt-4 text-sm" aria-live="polite">{(records.length + notes.length).toLocaleString("fa-IR")} نتیجه</p><ul className="mt-4 divide-y border-y">{records.map(r => <li key={r.id} className="py-4"><div className="text-xs text-muted-foreground">{recordKinds[r.kind]} · {r.country}</div><h2 className="text-xl"><RecordLink record={r} /></h2><StatusBadge status={r.status} /></li>)}{notes.map(a => <li key={a.slug} className="py-4"><h2 className="text-xl"><Link to="/research/$slug/" params={{ slug: a.slug }}>{a.title}</Link></h2><StatusBadge status={a.status} /></li>)}</ul>{!records.length && !notes.length && <p className="mt-6">نتیجه‌ای یافت نشد.</p>}</div>;
}