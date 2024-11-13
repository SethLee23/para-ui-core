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

/**
 * @desc 判断是否为对象
 * @param val
 * @return boolean
 * */
export const isObject = (val: any) => {
    return Object.prototype.toString.call(val) === '[object Object]';
}

export default {
    isObject,
    getDateYYYYMMddHHMM,
    pixelReplacement
}
