import type { Options as SucraseOptions } from "sucrase";

export type { SucraseOptions };
export type Sandbox = Record<string | symbol, unknown>;


export const DEFAULT_SUCRASE_OPTIONS: SucraseOptions = {
  transforms: ["jsx",'typescript'],
  production: true,
  disableESTransforms:true
};

export const BUILD_IN_SANDBOX_KEY = ["___BRIDGE___"];
