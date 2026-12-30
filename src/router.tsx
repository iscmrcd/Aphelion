import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { languageRewrite } from "./lib/lang-url";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    // English is served under /en; see src/lib/lang-url.ts.
    rewrite: languageRewrite,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: ({ error }) => (
      <div style={{ padding: 20 }}>
        <h1>Error</h1>
        <pre>{error instanceof Error ? error.message : String(error)}</pre>
      </div>
    ),
  });

  return router;
};
