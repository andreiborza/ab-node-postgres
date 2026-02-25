import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "https://2d9ab053ee90aa2e40ad55094c940343@o447951.ingest.us.sentry.io/4508245640282112",
  tracesSampleRate: 1.0,
  debug: true,
});
