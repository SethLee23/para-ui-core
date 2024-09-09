/**
 * @author linhd
 * @date 2024/3/19 13:31
 * @description 工具库
 */
import React from 'react';

interface DateYYYYMMddHHMM {
    month?: number;
    day?: number;
    week?: number;
    weekDay?: number;
    hm?: string;
    date?: string;
}

export const getDateYYYYMMddHHMM = (str: string): DateYYYYMMddHHMM => {
    const time = new Date(str);
    const month = time.getMonth() + 1;
    const day = time.getDate();
    const weekDay = time.getDay() === 0 ? 7 : time.getDay();
    const hm = str.split(' ')[1];
    const date = str.split(' ')[0];
    const week = Math.ceil(day / 7);

    return {
        month,
        day,
        weekDay,
        hm,
        week,
        date
    }
}

export const pixelReplacement = (str: number | string): string => {
    if (typeof str === 'number') {
        return str + 'px';
    }
    return str;
}

export default {getDateYYYYMMddHHMM, pixelReplacement}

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
// 实现一个节流函数，throttle接受一个函数func和delay时间作为参数,返回一个节流函数。使用泛型T保证返回节流函数的类型与原func一致
export function throttle<T extends (...args: any[]) => any>(func: T, delay: number) {
    let flag = true;
    return function (this: any, ...args: any[]) {
        if (!flag) return;
        flag = false;
        setTimeout(() => {
            func.apply(this, args);
            flag = true;
        }, delay);
    } as T;
}