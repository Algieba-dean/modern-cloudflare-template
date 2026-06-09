import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

type Bindings = {
  APP_ENV?: string;
};

const app = new Hono<{ Bindings: Bindings }>().basePath("/api");

app.use("*", logger());
app.use(
  "*",
  cors({
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    origin: ["http://localhost:5173"],
  }),
);

app.get("/health", (context) =>
  context.json({
    environment: context.env.APP_ENV ?? "local",
    ok: true,
    service: "modern-cloudflare-template",
  }),
);

app.notFound((context) =>
  context.json(
    {
      error: "Not Found",
      path: new URL(context.req.url).pathname,
    },
    404,
  ),
);

export const onRequest: PagesFunction<Bindings> = (context) =>
  app.fetch(context.request, context.env);
