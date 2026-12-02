import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Start instaluje to automatycznie, gdy brakuje src/start.ts; własny plik z tego
// rezygnuje, więc dodajemy to jawnie, żeby funkcje serwerowe były chronione
// przed żądaniami z innych witryn.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

// requestMiddleware działa przy każdym żądaniu, functionMiddleware tylko przy funkcjach
// serwerowych. Dopisuj do tych tablic, nie zastępuj ich.
export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, csrfMiddleware],
}));
