import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { articles } from "@/lib/content";
import { meta, PageHeader } from "@/components/site/Layout";
import { SourceList, VerificationPanel } from "@/components/site/Verification";

export const Route = createFileRoute("/research/$slug")({
  loader: ({ params }) => {
    const a = articles.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) =>
    loaderData
      ? { meta: [...meta(loaderData.title, loaderData.excerpt).meta.filter((m) => !("property" in m && m.property === "og:type")), { property: "og:type", content: "article" }] }
      : { meta: [{ title: "یافت نشد | آبزی‌نگر" }, { name: "robots", content: "noindex" }] },
  component: ArticlePage,
});

function ArticlePage() {
  const a = Route.useLoaderData();
  return (
    <article className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div>
        <Link to="/research/" search={{ q: "", category: "" }} className="text-sm text-primary underline">← همهٔ مقالات</Link>
        <div className="mt-4"><PageHeader eyebrow={a.category} title={a.title}>{a.excerpt}</PageHeader></div>
        <div className="prose-fa mt-6">{a.body.map((p) => <p key={p}>{p}</p>)}</div>
        {a.slug === "omarsa-research-plan" && <Link to="/omarsa/" className="text-primary underline">رفتن به صفحهٔ طرح عمرسا</Link>}
      </div>
      <div className="space-y-4">
        <VerificationPanel status={a.status} />
        <SourceList ids={a.sourceIds} />
      </div>
    </article>
  );
}
