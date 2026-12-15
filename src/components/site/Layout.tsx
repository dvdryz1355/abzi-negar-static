import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { brand } from "@/lib/content";
import { useId } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export const nav = [
  { to: "/", label: "خانه" },
  { to: "/about/", label: "دربارهٔ ما" },
  { to: "/farms/", label: "مزارع جهان" },
  { to: "/research/", label: "تحلیل‌ها" },
  { to: "/companies/", label: "شرکت‌ها" },
  { to: "/technologies/", label: "فناوری‌ها" },
  { to: "/documentaries/", label: "مستندها" },
  { to: "/sources/", label: "منابع" },
  { to: "/data/", label: "داده" },
  { to: "/glossary/", label: "واژه‌نامه" },
  { to: "/methodology/", label: "روش‌شناسی" },
  { to: "/contact/", label: "تماس" },
] as const;

function SearchBox({ onDone }: { onDone?: () => void }) {
  const navigate = useNavigate();
  const inputId = useId();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        navigate({ to: "/search/", search: { q: q.trim() } });
        onDone?.();
      }}
      className="flex items-center gap-1"
    >
      <label htmlFor={inputId} className="sr-only">جست‌وجو در سایت</label>
      <input id={inputId} value={q} onChange={(e) => setQ(e.target.value)} placeholder="جست‌وجو…" className="h-9 w-40 rounded-sm border bg-card px-2 text-sm placeholder:text-muted-foreground" />
      <Button type="submit" aria-label="جست‌وجو" className="grid size-9 place-items-center rounded-sm bg-primary text-primary-foreground">
        <Search className="size-4" aria-hidden="true" />
      </Button>
    </form>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b bg-background">
      <div className="container-ed grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
        <Link to="/" className="min-w-0">
          <span className="block font-display text-2xl font-bold text-ink">آبزی‌نگر</span>
          <span className="block truncate text-xs text-muted-foreground">مشاهده، مستندسازی، تحلیل</span>
        </Link>
        <div className="hidden md:block"><SearchBox /></div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button aria-label="باز کردن منو" className="grid min-h-11 min-w-11 place-items-center rounded-sm border md:hidden">
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background" dir="rtl">
            <SheetTitle className="font-display">منو</SheetTitle>
            <div className="mt-4"><SearchBox onDone={() => setOpen(false)} /></div>
            <nav aria-label="منوی اصلی موبایل" className="mt-6 flex flex-col">
              {nav.map((n) => (
                <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="border-b py-3" activeProps={{ className: "font-bold text-primary" }} activeOptions={{ exact: n.to === "/" }}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
      <nav aria-label="منوی اصلی" className="hidden border-t md:block">
        <ul className="container-ed flex flex-wrap gap-x-6 py-2 text-sm">
          {nav.map((n) => (
            <li key={n.to}>
              <Link to={n.to} className="py-1 hover:text-primary" activeProps={{ className: "font-bold text-primary underline underline-offset-8" }} activeOptions={{ exact: n.to === "/" }}>
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 rule-top bg-muted">
      <div className="container-ed grid gap-6 py-8 text-sm sm:grid-cols-2">
        <div>
          <div className="font-display text-xl font-bold text-ink">آبزی‌نگر</div>
          <p className="text-muted-foreground">مشاهده، مستندسازی، تحلیل</p>
          <p className="mt-2 text-muted-foreground">رصد و تحلیل مزارع جهان بر پایه منابع قابل بررسی</p>
        </div>
        <ul className="grid grid-cols-2 gap-1">
          {nav.map((n) => (
            <li key={n.to}><Link to={n.to} className="hover:text-primary">{n.label}</Link></li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export function PageHeader({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="rule-top pt-6">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      {children && <div className="mt-3 max-w-2xl text-muted-foreground">{children}</div>}
    </div>
  );
}

export function meta(title: string, description: string) {
  const t = `${title} | آبزی‌نگر`;
  return {
    meta: [
      { title: t },
      { name: "description", content: description },
      { property: "og:title", content: t },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
