import { ExternalLink, ShieldCheck, ShieldAlert, Clock, CalendarClock } from "lucide-react";
import { sourceById, statusHelp, statusLabel, type Status } from "@/lib/content";
import { cn } from "@/lib/utils";

const styles: Record<Status, string> = {
  verified: "border-verified text-verified",
  pending: "border-pending text-pending",
  unverified: "border-unverified text-unverified",
  planned: "border-planned text-planned",
  historical: "border-pending text-pending", company: "border-planned text-planned", estimate: "border-pending text-pending", analysis: "border-primary text-primary", unavailable: "border-border text-muted-foreground",
};
const icons = { verified: ShieldCheck, pending: Clock, unverified: ShieldAlert, planned: CalendarClock, historical: CalendarClock, company: ShieldAlert, estimate: Clock, analysis: ShieldCheck, unavailable: ShieldAlert };

export function StatusBadge({ status, className }: { status: Status; className?: string }) {
  const Icon = icons[status];
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-sm border bg-card px-2 py-0.5 text-xs font-semibold", styles[status], className)}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {statusLabel[status]}
    </span>
  );
}

export function VerificationPanel({ status }: { status: Status }) {
  return (
    <aside aria-label="وضعیت راستی‌آزمایی" className={cn("rounded-md border-s-4 bg-card p-4", styles[status])}>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-foreground">وضعیت راستی‌آزمایی:</span>
        <StatusBadge status={status} />
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{statusHelp[status]}</p>
    </aside>
  );
}

export function SourceList({ ids }: { ids: string[] }) {
  const list = ids.map(sourceById).filter((s): s is NonNullable<typeof s> => Boolean(s));
  return (
    <section aria-labelledby="sources-h" className="rounded-md border bg-card p-4">
      <h2 id="sources-h" className="text-lg">منابع</h2>
      {list.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">هیچ منبعی برای این صفحه ثبت نشده است.</p>
      ) : (
        <ol className="mt-2 space-y-3">
          {list.map((s) => (
            <li key={s.id} className="text-sm">
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-4" dir="auto">
                {s.title}
                <ExternalLink className="size-3.5" aria-hidden="true" />
                <span className="sr-only">(در پنجرهٔ جدید)</span>
              </a>
              <div className="text-muted-foreground">{s.publisher}</div>
              <div className="text-muted-foreground">{s.note}</div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
