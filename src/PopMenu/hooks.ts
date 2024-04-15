/*
 * @Author: ygj
 * @Date: 2024-04-08 10:09:01
 * @LastEditTime: 2024-04-09 10:13:36
 * @LastEditors: ygj
 * @Description:
 * @FilePath: /para-ui-core/src/PopMenu/hooks.ts
 */
import React, { useEffect, useRef, useState } from 'react';
import { TPopMenuValue } from './interface';

// 获取组件宽度
export const useComponentWidth = (efts: any[]) => {
    const [width, setWidth] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        // 获取 children 的宽度设置为最小宽度
        const childrenWidth = ref.current?.getBoundingClientRect().width || 0;
        setWidth(childrenWidth);
    }, [ref.current, ...efts]);
    return {
        width,
        ref
    };
};
// 获取弹出菜单的值 TPopMenuValue
const usePopMenuValue = (value: TPopMenuValue) => {};
