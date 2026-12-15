import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { atlasQuery } from "@/content/atlas";
import { AtlasDetail } from "@/components/site/Atlas";
import { regions } from "@/lib/content";
import { meta, PageHeader } from "@/components/site/Layout";
import { SourceList, VerificationPanel } from "@/components/site/Verification";

export const Route = createFileRoute("/farms/$slug")({
  loader: async ({ params, context }) => {
    const records = await context.queryClient.ensureQueryData(atlasQuery);
    const farm = records.find(r => r.kind === "farm" && r.slug === params.slug);
    if (farm) return { type: "farm" as const, farm, records };
    const region = regions.find((r) => r.slug === params.slug);
    if (!region) throw notFound();
    return { type: "region" as const, region };
  },
  head: ({ loaderData }) =>
    loaderData ? meta(loaderData.type === "farm" ? `${loaderData.farm.title} | بررسی مستند یک مزرعه پرورش میگو در اکوادور` : loaderData.region.name, loaderData.type === "farm" ? loaderData.farm.body : loaderData.region.summary) : { meta: [{ title: "یافت نشد | آبزی‌نگر" }, { name: "robots", content: "noindex" }] },
  component: Region,
});

function Region() {
  const loaded = Route.useLoaderData();
  if (loaded.type === "farm") return <AtlasDetail record={loaded.farm} records={loaded.records} />;
  const r = loaded.region;
  return (
    <article className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div>
        <Link to="/farms/" search={{ q: "", province: "" }} className="text-sm text-primary underline">← بازگشت به پروفایل‌ها</Link>
        <div className="mt-4"><PageHeader eyebrow={`استان ${r.province}`} title={r.name}>{r.summary}</PageHeader></div>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[28rem] border text-sm">
            <caption className="sr-only">مشخصات پروفایل</caption>
            <tbody>
              {[["استان", r.province], ["تعداد مزارع", "ثبت نشده"], ["گونه‌های پرورشی", "تأیید نشده"], ["تولید سالانه", "منتشر نمی‌شود تا تأیید شود"], ["آخرین بازدید میدانی", "انجام نشده"]].map(([k, v]) => (
                <tr key={k} className="border-b"><th scope="row" className="bg-muted p-2 text-start font-semibold">{k}</th><td className="p-2">{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className="mt-8 text-xl">پرسش‌های باز پژوهشی</h2>
        <ul className="mt-2 list-disc ps-6">{r.openQuestions.map((q) => <li key={q}>{q}</li>)}</ul>
      </div>
      <div className="space-y-4">
        <VerificationPanel status={r.status} />
        <SourceList ids={r.sourceIds} />
      </div>
    </article>
  );
}
