import { createFileRoute, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { atlasQuery } from "@/content/atlas";
import { AtlasDetail } from "@/components/site/Atlas";
import { meta } from "@/components/site/Layout";
export const Route = createFileRoute("/records/$slug")({ loader: async ({context,params}) => { const records = await context.queryClient.ensureQueryData(atlasQuery); const record=records.find(r=>r.slug===params.slug); if(!record) throw notFound(); return record; }, head: ({loaderData}) => meta(loaderData?.title ?? "پرونده یافت نشد", loaderData?.body ?? "پرونده پژوهشی آبزی‌نگر"), component: Detail });
function Detail(){ const record=Route.useLoaderData(); const {data}=useSuspenseQuery(atlasQuery); return <AtlasDetail record={record} records={data}/>; }
