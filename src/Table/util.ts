import {HeadLocalStorage, HeadLocalStorageItem, ReqProps} from "./interface";
import {Get, Post} from "@paraview/lib";

/**
 * 发送请求
 * @param obj {ReqProps} 请求信息
 */
export const requestFunc = (obj: ReqProps) => {
    const {
        method,
        url,
        ctx,
        data,
        ...otherProps
    } = obj;
    if (method === 'Get') {
        return Get({
            url: url,
            ctx,
            ...otherProps
        })
    }
    if (method === 'Post') {
        return Post({
            url: url,
            ctx,
            data,
            ...otherProps
        })
    }
}

/**
 * 处理get请求地址
 * @param obj {ReqProps} 请求信息
 * @return string get请求地址参数
 */
export const handGetReqParams = (obj: ReqProps): string => {
    let str: string = obj.url;
    const params: any = obj.data || {};
    const arrKey: any = Object.keys(params);
    const paramsArr: string[] = [];
    for (let i = 0, l = arrKey.length; i < l; i++) {
        const key: string = arrKey[i];
        let val: any = params[key];
        if (typeof val === 'object') {
            val = encodeURIComponent(JSON.stringify(val));
        } else {
            val = encodeURIComponent(val);
        }
        paramsArr.push(key + '=' + val);
    }
    const paramsStr: string = paramsArr.join('&');
    const pos: number = str.indexOf('?');
    if (pos !== -1) {
        str += (pos === str.length - 1 ? '' : '&') + paramsStr;
    } else {
        str += '?' + paramsStr;
    }
    return str;
}

/**
 * 提取字符串里面的数字
 * */
export const getStringInNumber = (str: string | number) => {
    if (typeof str === 'number') return str;
    const strHand: string = str.replace(/[^0-9$]/ig, '');
    return Number(strHand);
}

/**
 * 获取选择列localStorage
 * @param key {string} 键值
 * @param num {number} 过期天数
 * */
export const getLocalStorageSelectHead = (key: string, num: number): HeadLocalStorageItem => {
    //debugger
    const headJsonStr: string = window.localStorage.getItem('_paraui_table_head') || '{}';
    const headJson: HeadLocalStorage = JSON.parse(headJsonStr);
    const headJsonArr: string[] = Object.keys(headJson);
    for (let i = 0, l = headJsonArr.length; i < l; i++) {
        const keyStr: string = headJsonArr[i];
        const item: HeadLocalStorageItem = headJson[i];
        if (!item) continue;
        const newDate: number = new Date().getTime(); // 当前时间
        const endTime: number = item.storageTime + item.validity; // 过期时间
        // 过期时间 小于 当前时间, 说明已经过期了, 删除当前表格列数据
        if (endTime < newDate) {
            delete headJson[keyStr];
        }
    }
    const headJsonItem: HeadLocalStorageItem = headJson[key];
    // 重置过期时间
    if (headJsonItem) {
        headJsonItem.storageTime = new Date().getTime();
        headJsonItem.validity = num * (60 * 60 * 24);
    }
    return headJsonItem || {};
}

/**
 * 设置选择列localStorage
 * @param key {string} 键值
 * @param val {HeadLocalStorageItem} 保存值
 * */
export const setLocalStorageSelectHead = (key: string, val: HeadLocalStorageItem) => {
    const headJsonStr: string = window.localStorage.getItem('_paraui_table_head') || '{}';
    const headJson: HeadLocalStorage = JSON.parse(headJsonStr);
    headJson[key] = val;
    window.localStorage.setItem('_paraui_table_head', JSON.stringify(headJson));
}

/**
 * 查找元素
 * @param el 当前元素
 * @param selector 查找元素class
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
}
