import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { meta, PageHeader } from "@/components/site/Layout";

export const Route = createFileRoute("/contact")({
  head: () => meta("تماس", "راه‌های تماس با تحریریهٔ آبزی‌نگر. فرم پیام هنوز به سرویس ارسال متصل نیست."),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-xl">
      <PageHeader eyebrow="تماس" title="تماس با تحریریه" />
      <div role="note" className="mt-6 rounded-md border-s-4 border-pending bg-card p-4 text-sm">
        فرم زیر هنوز به هیچ سرویس ارسال پیام یا خبرنامه متصل نیست و پیامی ذخیره یا ارسال نمی‌شود.
      </div>
      <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <div>
          <label htmlFor="cn" className="text-sm font-semibold">نام</label>
          <input id="cn" required className="mt-1 h-10 w-full rounded-sm border bg-card px-3" />
        </div>
        <div>
          <label htmlFor="ce" className="text-sm font-semibold">ایمیل</label>
          <input id="ce" type="email" required dir="ltr" className="mt-1 h-10 w-full rounded-sm border bg-card px-3 text-end" />
        </div>
        <div>
          <label htmlFor="cm" className="text-sm font-semibold">پیام</label>
          <textarea id="cm" required rows={5} className="mt-1 w-full rounded-sm border bg-card p-3" />
        </div>
        <button type="submit" className="min-h-11 rounded-sm bg-primary px-5 text-primary-foreground">بررسی فرم</button>
      </form>
      <p aria-live="polite" className="mt-4 text-sm">{sent && "فرم معتبر است، اما چون سرویس ارسال پیکربندی نشده، پیام شما ارسال نشد."}</p>
    </div>
  );
}
