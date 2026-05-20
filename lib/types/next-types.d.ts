declare module "next" {
  export interface NextConfig {
    [key: string]: unknown;
  }

  export interface Metadata {
    title?: string;
    description?: string;
  }
}

declare module "next/types.js" {
  export type ResolvingMetadata = unknown;
  export type ResolvingViewport = unknown;
}
