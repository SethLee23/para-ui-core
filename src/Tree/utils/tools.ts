import {DataNode, Key} from "rc-tree/lib/interface";

interface RFiled {
    key: string;
    parentId: string;
}

//cls前缀
export const getPrefixCls = (suffixCls?: string, customizePrefixCls?: string) => {
    if (customizePrefixCls) return customizePrefixCls;
    return suffixCls ? `paraui-${suffixCls}` : 'paraui';
};

//防抖
export const debounce = (func: Function, wait: number = 0, options?: any) => {
    let lastArgs: any,
        lastThis: any,
        maxWait: any,
        result: any,
        timerId: any,
        lastCallTime: any;

    let lastInvokeTime = 0
    let leading = false
    let maxing = false
    let trailing = true

    // Bypass `requestAnimationFrame` by explicitly setting `wait=0`.
    const useRAF = (!wait && wait !== 0 && typeof window.requestAnimationFrame === 'function')

    if (typeof func !== 'function') {
        throw new TypeError('Expected a function')
    }
    wait = +wait || 0
    if (typeof options === 'object') {
        leading = !!options.leading
        maxing = 'maxWait' in options
        maxWait = maxing ? Math.max(+options.maxWait || 0, wait) : maxWait
        trailing = 'trailing' in options ? !!options.trailing : trailing
    }

    function invokeFunc(time: any) {
        const args = lastArgs
        const thisArg = lastThis

        lastArgs = lastThis = undefined
        lastInvokeTime = time
        result = func.apply(thisArg, args)
        return result
    }

    function startTimer(pendingFunc: any, wait: any) {
        if (useRAF) {
            window.cancelAnimationFrame(timerId)
            return window.requestAnimationFrame(pendingFunc)
        }
        return setTimeout(pendingFunc, wait)
    }

    function cancelTimer(id: any) {
        if (useRAF) {
            return window.cancelAnimationFrame(id)
        }
        clearTimeout(id)
    }

    function leadingEdge(time: any) {
        // Reset any `maxWait` timer.
        lastInvokeTime = time
        // Start the timer for the trailing edge.
        timerId = startTimer(timerExpired, wait)
        // Invoke the leading edge.
        return leading ? invokeFunc(time) : result
    }

    function remainingWait(time: any) {
        const timeSinceLastCall = time - lastCallTime
        const timeSinceLastInvoke = time - lastInvokeTime
        const timeWaiting = wait - timeSinceLastCall

        return maxing
            ? Math.min(timeWaiting, maxWait - timeSinceLastInvoke)
            : timeWaiting
    }

    function shouldInvoke(time: any) {
        const timeSinceLastCall = time - lastCallTime
        const timeSinceLastInvoke = time - lastInvokeTime

        // Either this is the first call, activity has stopped and we're at the
        // trailing edge, the system time has gone backwards and we're treating
        // it as the trailing edge, or we've hit the `maxWait` limit.
        return (lastCallTime === undefined || (timeSinceLastCall >= wait) ||
            (timeSinceLastCall < 0) || (maxing && timeSinceLastInvoke >= maxWait))
    }

    function timerExpired() {
        const time = Date.now()
        if (shouldInvoke(time)) {
            return trailingEdge(time)
        }
        // Restart the timer.
        timerId = startTimer(timerExpired, remainingWait(time))
    }

    function trailingEdge(time: any) {
        timerId = undefined

        // Only invoke if we have `lastArgs` which means `func` has been
        // debounced at least once.
        if (trailing && lastArgs) {
            return invokeFunc(time)
        }
        lastArgs = lastThis = undefined
        return result
    }

    function cancel() {
        if (timerId !== undefined) {
            cancelTimer(timerId)
        }
        lastInvokeTime = 0
        lastArgs = lastCallTime = lastThis = timerId = undefined
    }

    function flush() {
        return timerId === undefined ? result : trailingEdge(Date.now())
    }

    function pending() {
        return timerId !== undefined
    }

    function debounced(...args: any) {
        const time = Date.now()
        const isInvoking = shouldInvoke(time)

        lastArgs = args
        // @ts-ignore
        lastThis = this
        lastCallTime = time

        if (isInvoking) {
            if (timerId === undefined) {
                return leadingEdge(lastCallTime)
            }
            if (maxing) {
                // Handle invocations in a tight loop.
                timerId = startTimer(timerExpired, wait)
                return invokeFunc(lastCallTime)
            }
        }
        if (timerId === undefined) {
            timerId = startTimer(timerExpired, wait)
        }
        return result
    }

    debounced.cancel = cancel
    debounced.flush = flush
    debounced.pending = pending
    return debounced
};

//深拷贝包括函数
export const deepCopy = (target: any) => {
    let copyedObjs: any = [];//此数组解决了循环引用和相同引用的问题，它存放已经递归到的目标对象
    function _deepCopy(target: any) {
        if ((typeof target !== 'object') || !target) {
            return target;
        }
        for (let i = 0; i < copyedObjs.length; i++) {
            if (copyedObjs[i].target === target) {
                return copyedObjs[i].copyTarget;
            }
        }
        let obj: any = {};
        if (Array.isArray(target)) {
            obj = [];//处理target是数组的情况
        }
        copyedObjs.push({target: target, copyTarget: obj})
        Object.keys(target).forEach(key => {
            if (obj[key]) {
                return;
            }
            obj[key] = _deepCopy(target[key]);
        });
        return obj;
    }

    return _deepCopy(target);
};

//树结构转扁平
export const flatten = (data: any[]): any[] => {
    return data ? data.reduce((arr, {children = [], ...rest}) =>
        arr.concat([rest], flatten(children)), []) : [];
};

//数组转树结构
export const convert = (list: any, rFiled: RFiled = {key: 'key', parentId: 'parentId'}) => {
    const res: any = [];
    const map = list.reduce((acc: any, v: any) => (acc[v[rFiled.key]] = v, acc), {});
    for (const item of list) {
        const parentId: string = item[rFiled.parentId];
        if (parentId in map) {
            const parent = map[parentId];
            parent.children = parent.children || [];
            parent.children.push(item);
        } else {
            res.push(item);
        }
    }
    return res;
};

//本地过滤时，转为树结构
export const convertByFilter = (sourceList: any[], filterList: any[], rFiled: RFiled = {
    key: 'key',
    parentId: 'parentId'
}): any[] => {
    const obj: any = {};
    const map = sourceList.reduce((acc, v) => (acc[v[rFiled.key]] = v, acc), {});
    const filterMap = filterList.reduce((acc, v) => (acc[v[rFiled.key]] = v, acc), {});
    for (const item of sourceList) {
        if (item[rFiled.key] in filterMap)
            _handleNode(item);
    }

    function _handleNode(node: any) {
        obj[node[rFiled.key]] = node;
        const parent = map[node[rFiled.parentId]];
        if (!parent) return;
        obj[parent[rFiled.key]] = parent;
        if (parent[rFiled.parentId]) _handleNode(parent);
    }

    const tempArr = Object.keys(obj).reduce((acc: any, curr: any) => acc.concat(obj[curr]), []);
    return convert(tempArr);
};

//获得没有匹配数据的keys
export const getUnMatchDataOfKeys = (keys: Key[], oriData: DataNode[]) => {
    const tKeys: Key[] = [];
    const flatData = flatten(oriData);
    for (let k of keys) {
        let idx: number = flatData.findIndex((node: DataNode) => node.key === k);
        if (idx === -1) {
            tKeys.push(k);
        }
    }
    return tKeys;
};

//获得checkedkeys
export const getCheckedKeys = (cKeys: Key[] | { checked: Key[]; halfChecked: Key[] }): Key[] => {
    if (!Array.isArray(cKeys)) {
        return cKeys.checked;
    }
    return cKeys;
};

//获得halfchecked keys
export const getHalfCheckedKeys = (cKeys: Key[] | { checked: Key[]; halfChecked: Key[] }): Key[] => {
    if (!Array.isArray(cKeys)) {
        return cKeys.halfChecked;
    }
    return [];
};
