import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHeader } from "@/components/site/Layout";
import { VerificationPanel } from "@/components/site/Verification";

export const Route = createFileRoute("/omarsa")({
  head: () => meta("مستند عمرسا — طرح پژوهشی", "عمرسا یک پروژهٔ مستند پژوهشی برنامه‌ریزی‌شده است و هنوز تولید نشده است."),
  component: Omarsa,
});

const phases = [
  ["۱", "تعریف پرسش پژوهشی و بازبینی منابع", "برنامه‌ریزی‌شده"],
  ["۲", "اخذ مجوزها و رضایت‌نامهٔ مشارکت‌کنندگان", "شروع نشده"],
  ["۳", "پژوهش و فیلم‌برداری میدانی", "شروع نشده"],
  ["۴", "راستی‌آزمایی، تدوین و انتشار", "شروع نشده"],
];

function Omarsa() {
  return (
    <article className="space-y-8">
      <div role="note" className="rounded-md border-2 border-planned bg-card p-4 font-semibold text-planned">
        توجه: «عمرسا» یک پروژهٔ پژوهشی برنامه‌ریزی‌شده است. هیچ فیلم، مصاحبه یا یافته‌ای هنوز وجود ندارد.
      </div>
      <PageHeader eyebrow="مستند — پروژهٔ برنامه‌ریزی‌شده" title="عمرسا">
        طرحی برای یک مستند پژوهشی دربارهٔ آبزی‌پروری بر پایهٔ مشاهدهٔ میدانی و منابع قابل‌راستی‌آزمایی.
      </PageHeader>
      <VerificationPanel status="planned" />
      <section>
        <h2 className="text-2xl">مراحل پیشنهادی</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[30rem] border text-sm">
            <thead className="bg-muted"><tr><th scope="col" className="p-2 text-start">مرحله</th><th scope="col" className="p-2 text-start">شرح</th><th scope="col" className="p-2 text-start">وضعیت</th></tr></thead>
            <tbody>{phases.map(([n, d, s]) => <tr key={n} className="border-t"><td className="p-2">{n}</td><td className="p-2">{d}</td><td className="p-2">{s}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">زمان‌بندی، بودجه و تیم تولید هنوز تعیین نشده‌اند.</p>
      </section>
    </article>
  );
}
