import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import { sitePath } from "@/lib/site";
import { SiteFooter, SiteHeader } from "@/components/site/Layout";

function NotFoundComponent() {
  return (
    <div className="container-ed py-24 text-center">
      <h1 className="text-6xl font-bold">۴۰۴</h1>
      <p className="mt-4 text-muted-foreground">صفحهٔ مورد نظر پیدا نشد.</p>
      <Link to="/" className="mt-6 inline-block rounded-sm bg-primary px-4 py-2 text-primary-foreground">بازگشت به خانه</Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="container-ed py-24 text-center">
      <h1 className="text-xl font-semibold">این صفحه بارگذاری نشد</h1>
      <button
        onClick={() => { router.invalidate(); reset(); }}
        className="mt-6 rounded-sm bg-primary px-4 py-2 text-primary-foreground"
      >
        تلاش دوباره
      </button>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "آبزی‌نگر" },
      { name: "description", content: "آبزی‌نگر — مشاهده، مستندسازی، تحلیل آبزی‌پروری" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: sitePath("/favicon.ico"), type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:m-2 focus:bg-card focus:p-2">پرش به محتوا</a>
      <SiteHeader />
      <main id="main" className="container-ed py-8">
        <Outlet />
      </main>
      <SiteFooter />
    </QueryClientProvider>
  );
}
