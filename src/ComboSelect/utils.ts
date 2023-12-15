//获取替换字段
export const getReplaceField = (mode: string, repl: any, tableP: any, treeP: any) => {
    let t = {};
    if (mode === 'tree') t = treeP?.replaceFields;
    else t = tableP?.replaceFields;
    return { ...repl, ...t };
};
//to array
export const toArray = (list: any): any[] => {
    if (!list) return [];
    return Array.isArray(list) ? list : JSON.stringify(list) === '{}' ? [] : [list];
};

export const isRemoteLoad = (mode: string, props: any) => {
    if (mode === 'table') {
        return !(props && Array.isArray(props.data));
    }
    return !(props && Array.isArray(props.treeData));
};

export const getOverlaySize = (mode: string, isRemoteLoad: boolean = false, maxHeight?: number, height?: number) => {
    const screenH = 720;
    const treeOverlay = `${maxHeight || 254}px`;
    const listOverlay = `${maxHeight || 232}px`;
    // let largeScreenH = 880;
    const largeTreeOverlayH = `${maxHeight || 338}px`;
    const largeListOverlayH = `${maxHeight || 304}px`;
    const clientH = document.documentElement.clientHeight;
    const fixHeight = height !== undefined ? 'height' : 'maxHeight';

    if (mode === 'tree') {
        //tree
        if (clientH <= screenH) {
            //小屏幕
            return isRemoteLoad ? { height: treeOverlay } : { [fixHeight]: treeOverlay };
        }
        //大屏幕
        return isRemoteLoad ? { height: largeTreeOverlayH } : { [fixHeight]: largeTreeOverlayH };
    } else if (mode === 'list') {
        //list
        if (clientH <= screenH) {
            return isRemoteLoad ? { [fixHeight]: listOverlay } : { [fixHeight]: listOverlay };
        }
        return isRemoteLoad ? { [fixHeight]: largeListOverlayH } : { [fixHeight]: largeListOverlayH };
    } else {
        //table
        return { height: `${maxHeight ?? height ?? 380}px` };
    }
};

// 实现一个防抖函数，debounce接受一个函数func和delay时间作为参数,返回一个防抖函数。使用泛型T保证返回防抖函数的类型与原func一致
export function debounce<T extends (...args: any[]) => any>(func: T, delay: number) {
    let timer: any;
    return function (this: any, ...args: any[]) {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    } as T;
}

/** 
 * @description 查询元素是不是在父元素内
 * @param {HTMLElement} el 当前元素
 * @param {any} parent 父元素的匹配器
 */
export const closest = (el: any, selector: any) => {
    const matchesSelector = el.matches || el.webkitMatchesSelector || el.mozMatchesSelector || el.msMatchesSelector;
    while (el) {
        if (matchesSelector.call(el, selector)) {
            break;
        }
        el = el.parentElement;
    }
    return el;
};