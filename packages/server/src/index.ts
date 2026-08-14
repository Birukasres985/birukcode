import { Hono } from 'hono';
import {sentry} from "@sentry/Hono/bun";
import * as Sentry from "@sentry/hono/bun";
import { HTTPException } from 'hono/http-exception';
import { id } from 'zod/locales';
import sessions from './routes/session';
import chat from './routes/chat';



const app = new Hono();

app.use(
  sentry(app, {
    dsn: "https://efdb745c266f4dac34082c9166fd59ac@o4511870867931136.ingest.us.sentry.io/4511870974885888",
    tracesSampleRate: 1.0,
    enableLogs: true,
    dataCollection: {
    },
  }),
);

app.get("/debug-sentry", () => {
  // Send a log before throwing the error
  Sentry.logger.info('User triggered test error', {
    action: 'test_error_endpoint',
  });
  // Send a test metric before throwing the error
  Sentry.metrics.count('test_counter', 1);
  throw new Error("My first Sentry error!");
});

app.onError((error, c) => {
    if (error instanceof HTTPException){
        return c.json({
            error: error.message || "Request failed",
        }, error.status);
    };

    console.error("Unhandled server error", error);
    return c.json({ error: "Internal server error"}, 500);
    
});

const routes = app.route("/sessions", sessions).route("/chat", chat);

export type AppType =typeof routes;

export default {port: 3000, fetch: app.fetch, idleTimeout: 255};