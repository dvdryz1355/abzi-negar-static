import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { findIndiaEvidence, type EvidenceMatch } from "@/lib/india-qa";

export function IndiaReportQuestions() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<EvidenceMatch[] | null>(null);

  return (
    <section className="space-y-4 border-t pt-8" aria-labelledby="report-questions-heading">
      <h2 id="report-questions-heading" className="text-2xl font-bold">جست‌وجو در متن گزارش</h2>
      <form className="space-y-3" onSubmit={(event) => {
        event.preventDefault();
        setResults(findIndiaEvidence(query));
      }}>
        <label htmlFor="india-question" className="block text-sm font-semibold">کلیدواژه یا پرسش شما</label>
        <textarea id="india-question" value={query} onChange={(event) => setQuery(event.target.value)} maxLength={1500} required rows={3} placeholder="مثلاً ShrimpTalk یا غذادهی هوشمند" className="w-full resize-y rounded-md border bg-background p-3 text-base" />
        <Button type="submit" disabled={!query.trim()}><Search />یافتن بخش‌های مرتبط</Button>
      </form>
      {results && (
        <div className="space-y-3" aria-live="polite">
          {results.length === 0 && <p>متن مرتبطی در گزارش پیدا نشد.</p>}
          {results.map(({ id, text }) => <blockquote key={id} className="whitespace-pre-line border-s-2 ps-4 text-sm"><span className="font-semibold" dir="ltr">[{id}]</span> {text}</blockquote>)}
        </div>
      )}
    </section>
  );
}
