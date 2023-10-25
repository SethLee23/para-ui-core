
import { DEFAULT_SUCRASE_OPTIONS, SucraseOptions,Sandbox } from "./constant";
import {UUID} from '@paraview/lib'
import { transform } from "sucrase";

export const compileWithSucrase = (code: string, options?: SucraseOptions) => {
  const result = transform(code, { ...DEFAULT_SUCRASE_OPTIONS, ...options });
  return result.code;
};


export const renderWithDependency = (code: string, dependency: Sandbox) => {
  try {
    const id = UUID();
    dependency.___BRIDGE___ = {};
    const bridge = dependency.___BRIDGE___ as Record<string, unknown>;
    const fn = new Function(
      "dependency",
      `with(dependency) {
          function fn(){  "use strict"; return (${code.trim()}); };
          ___BRIDGE___["${id}"] = fn.call(null);
      }
      `
    );
    fn.call(null, dependency);
    return bridge[id];
  } catch (error) {
    console.log('renderWithDependency error',error)
  }
};