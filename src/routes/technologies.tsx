import { createFileRoute } from "@tanstack/react-router";
import { atlasQuery } from "@/content/atlas";
import { AtlasList } from "@/components/site/Atlas";
import { meta } from "@/components/site/Layout";
import { technologyTopics } from "@/lib/content";
export const Route = createFileRoute("/technologies")({ head: () => meta("فناوری و تجهیزات", "فناوری و تجهیزات آبزی‌نگر با منابع قابل بررسی و وضعیت اعتبار اطلاعات."), loader: ({context}) => context.queryClient.ensureQueryData(atlasQuery), component: () => <><AtlasList kind="technology" title="فناوری و تجهیزات" /><section className="mt-10 border-t pt-5"><h2 className="text-xl">موضوعات در انتظار مستندسازی</h2><ul className="mt-3 grid gap-3 sm:grid-cols-2">{technologyTopics.map(t => <li key={t} className="border-b py-3">{t}<p className="text-xs text-muted-foreground">سازنده، شواهد عملکرد و محدودیت‌ها: نیازمند منبع معتبر</p></li>)}</ul></section></> });
