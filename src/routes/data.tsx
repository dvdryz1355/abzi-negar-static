import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { articles, regions, statusLabel, type Status } from "@/lib/content";
import { meta, PageHeader } from "@/components/site/Layout";

export const Route = createFileRoute("/data")({
  head: () => meta("داده", "وضعیت راستی‌آزمایی محتوای آبزی‌نگر. آمار تولید تا زمان تأیید منتشر نمی‌شود."),
  component: DataPage,
});

const order: Status[] = ["verified", "pending", "unverified", "planned"];

function DataPage() {
  const items = [...articles, ...regions];
  const rows = order.map((s) => ({ name: statusLabel[s], count: items.filter((i) => i.status === s).length }));
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="داده" title="داشبورد شفافیت">
        آبزی‌نگر هنوز هیچ آمار تولید تأییدشده‌ای ندارد؛ بنابراین اینجا فقط وضعیت راستی‌آزمایی محتوای خود سایت نمایش داده می‌شود.
      </PageHeader>
      <figure className="rounded-md border bg-card p-4">
        <figcaption className="mb-3 font-semibold">تعداد صفحات بر اساس وضعیت راستی‌آزمایی</figcaption>
        <div className="h-72 w-full" dir="ltr" role="img" aria-label={rows.map((r) => `${r.name}: ${r.count}`).join("، ")}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows} margin={{ left: 0, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} interval={0} />
              <YAxis allowDecimals={false} width={28} tick={{ fill: "var(--color-muted-foreground)" }} />
              <Tooltip />
              <Bar dataKey="count" name="تعداد" fill="var(--color-primary)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </figure>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[20rem] border text-sm">
          <caption className="sr-only">جدول وضعیت راستی‌آزمایی</caption>
          <thead className="bg-muted"><tr><th scope="col" className="p-2 text-start">وضعیت</th><th scope="col" className="p-2 text-start">تعداد</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.name} className="border-t"><td className="p-2">{r.name}</td><td className="p-2">{r.count.toLocaleString("fa-IR")}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
