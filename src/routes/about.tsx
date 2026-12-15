import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHeader } from "@/components/site/Layout";

export const Route = createFileRoute("/about")({
  head: () => meta("دربارهٔ ما", "آبزی‌نگر چیست، چه می‌کند و چه چیزهایی را هنوز نمی‌داند."),
  component: About,
});

function About() {
  return (
    <article>
      <PageHeader eyebrow="دربارهٔ ما" title="آبزی‌نگر چیست؟" />
      <div className="prose-fa mt-6">
        <p>آبزی‌نگر یک رسانهٔ پژوهشی مستقل دربارهٔ آبزی‌پروری است با شعار «مشاهده، مستندسازی، تحلیل».</p>
        <h2>اصول ما</h2>
        <ul>
          <li>هیچ عدد یا ادعایی بدون منبع منتشر نمی‌شود.</li>
          <li>وضعیت راستی‌آزمایی هر صفحه به‌صورت آشکار نمایش داده می‌شود.</li>
          <li>تصاویر تولیدشده با هوش مصنوعی یا جای‌نگهدار برچسب‌گذاری می‌شوند.</li>
        </ul>
        <h2>وضعیت فعلی</h2>
        <p>این نسخهٔ آزمایشی است. تیم تحریریه، نهاد حامی و نشانی تماس رسمی هنوز در سایت ثبت نشده‌اند و هیچ ادعایی دربارهٔ همکاری با شرکت یا سازمانی مطرح نمی‌شود.</p>
      </div>
    </article>
  );
}
