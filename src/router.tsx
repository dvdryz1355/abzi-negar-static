import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    basepath: import.meta.env.BASE_URL,
    trailingSlash: "always",
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    // NOTE: no dehydrate/hydrate options — adding them left client hydration suspended (verified in-browser).
  });

  return router;
};
