import { createFileRoute } from "@tanstack/react-router";
import { sources, statusHelp, type Status } from "@/lib/content";
import { meta, PageHeader } from "@/components/site/Layout";
import { SourceList, StatusBadge } from "@/components/site/Verification";

export const Route = createFileRoute("/methodology")({
  head: () => meta("روش‌شناسی و منابع", "چگونه آبزی‌نگر ادعاها را راستی‌آزمایی و منابع و تصاویر را برچسب‌گذاری می‌کند."),
  component: Methodology,
});

function Methodology() {
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="روش‌شناسی" title="روش کار و منابع" />
      <section>
        <h2 className="text-2xl">وضعیت‌های راستی‌آزمایی</h2>
        <ul className="mt-3 space-y-3">
          {(["verified", "pending", "unverified", "planned"] as Status[]).map((s) => (
            <li key={s} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3"><StatusBadge status={s} /><span className="text-sm">{statusHelp[s]}</span></li>
          ))}
        </ul>
      </section>
      <section className="prose-fa">
        <h2>تصاویر</h2>
        <p>هر تصویر یکی از این برچسب‌ها را دارد: «تولیدشده با هوش مصنوعی»، «جای‌نگهدار» یا عکس با نام عکاس و مجوز. در حال حاضر تنها تصویر سایت (صفحهٔ خانه) با هوش مصنوعی تولید شده و مکان واقعی را نشان نمی‌دهد.</p>
      </section>
      <SourceList ids={sources.map((s) => s.id)} />
    </div>
  );
}
