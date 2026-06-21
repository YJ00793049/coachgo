/// <reference types="vite/client" />

interface ImportMetaEnv {
  // AI runs server-side via the groqChat Cloud Function — no client key.
  readonly VITE_SENTRY_DSN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
