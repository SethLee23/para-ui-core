import { BUILD_IN_SANDBOX_KEY, Sandbox } from "./constant";

const isFunction = (functionToCheck:any)  => {
  if (typeof functionToCheck === 'function') {
    // 函数直接返回true
    return true;
  }
  if (typeof functionToCheck !== 'object') {
    // 非对象返回false
    return false;
  }
  // 判断对象是否有内部 [[Call]] 方法
  return typeof functionToCheck['[[Call]]'] === 'function';
}

export const withSandbox = (dependency: Sandbox) => {
  const top = typeof window === "undefined" ? global : window;
  const whitelist: (keyof Sandbox)[] = [...Object.keys(dependency), ...BUILD_IN_SANDBOX_KEY];
  const proxy = new Proxy(dependency, {
    has: () => true,
    get(_, prop) {
      if (whitelist.indexOf(prop) > -1) {
        const value = dependency[prop] as any;
        if (isFunction(value) && !value.prototype) {
          return value.bind(top);
        }
        return dependency[prop];
      } else {
        return null;
      }
    },
    set(_, prop, newValue) {
      if (whitelist.indexOf(prop) > -1) {
        dependency[prop] = newValue;
      }
      return true;
    },
  });
  return proxy;
};


