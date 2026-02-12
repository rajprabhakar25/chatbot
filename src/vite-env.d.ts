/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  // add other env variables starting with VITE_ here if needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
