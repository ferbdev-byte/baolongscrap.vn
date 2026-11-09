// This file configures the initialization of Sentry on the client.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

// Sentry is loaded after the page is idle so its ~1 MB (unminified) SDK stays out of the
// critical JS. shortcut: errors thrown in the first moments before it loads are not reported.
let sentry;

function loadSentry() {
  import('@sentry/nextjs').then((S) => {
    S.init({
      dsn: 'https://3e0ffdc212434a08f2c1df7d03e59931@o4510143701647360.ingest.us.sentry.io/4510143709970432',
      // Session Replay removed to cut client JS; errors and traces are still reported.
      tracesSampleRate: 0.2,
      enableLogs: true,
      debug: false,
    });
    sentry = S;
  });
}

if (typeof window !== 'undefined') {
  if ('requestIdleCallback' in window) window.requestIdleCallback(loadSentry, { timeout: 4000 });
  else setTimeout(loadSentry, 2000);
}

export const onRouterTransitionStart = (...args) => sentry?.captureRouterTransitionStart(...args);
