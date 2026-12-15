import { queryOptions } from "@tanstack/react-query";
import { mergeAtlas, type AtlasRecord } from "@/lib/content";
import publishedRecords from "./published-records.json";

// This is the app's read boundary. A future CMS can supply the same records at build time.
export const atlasRecords = mergeAtlas(publishedRecords as AtlasRecord[]);

export const atlasQuery = queryOptions({
  queryKey: ["research-atlas"],
  queryFn: () => atlasRecords,
  staleTime: Infinity,
});
