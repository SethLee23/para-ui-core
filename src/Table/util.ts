import {ReqProps} from "./interface";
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
