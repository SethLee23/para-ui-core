/**
 * @author linhd
 * @date 2023/3/29 14:18
 * @description 超出多行显示
 */
import React, {FunctionComponent, useRef, useState, useEffect} from 'react';
import {AutoTipsProps} from "./index";
import {$prefixCls} from "../GlobalContext/constant";

const AutoTipsMultiline: FunctionComponent<AutoTipsProps> = (props: AutoTipsProps) => {
    const {
        children,
        arrow = false,
        placement = "bottom-start",
        tips = '',
        className = '',
        beyondText = true,
        interactive = true,
        tipMaxWidth,
        line = 2,
        style
    } = props;

    // 判断浏览器是否是safari
    const isSafari = () => {
        const userAgent = navigator.userAgent;
        if (userAgent.indexOf("Safari") > -1) {
            return true;
        }
    }

    // 处理class
    const handClass = (): string => {
        let str: string = $prefixCls + '-auto-tips-multiline';
        if (isSafari()) str += ' ' + $prefixCls + '-auto-tips-safari';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div
            className={handClass()}
            style={style}
        >

        </div>
    );
};

export default AutoTipsMultiline;
