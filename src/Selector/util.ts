/**
 * @author linhd
 * @date 2022/7/28 2:37 PM
 * @description 选择器工具方法
 */
import {Get, Post} from "@paraview/lib";


export interface ReqFuncProps {
    method?: 'Get' | 'Post';
    /** 请求地址 */
    url: string;
    /** 请求上下文 */
    ctx?: string;
    /** 请求参数 */
    data?: any;

    [name: string]: any;
}

/**
 * 发送请求
 * @param obj {ReqFuncProps} 请求信息
 */
export const reqFunc = (obj: ReqFuncProps) => {
    const {
        method,
        data,
        ...otherProps
    } = obj;
    if (method === 'Get') {
        return Get({
            params: data,
            ...otherProps
        })
    }
    if (method === 'Post') {
        return Post({
            data,
            ...otherProps
        })
    }
}
