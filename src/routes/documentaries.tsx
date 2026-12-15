import { createFileRoute } from "@tanstack/react-router";
import { atlasQuery } from "@/content/atlas";
import { AtlasList } from "@/components/site/Atlas";
import { meta } from "@/components/site/Layout";
import { technologyTopics } from "@/lib/content";
export const Route = createFileRoute("/documentaries")({ head: () => meta("مستندها", "مستندها آبزی‌نگر با منابع قابل بررسی و وضعیت اعتبار اطلاعات."), loader: ({context}) => context.queryClient.ensureQueryData(atlasQuery), component: () => <><AtlasList kind="documentary" title="مستندها" /></> });
