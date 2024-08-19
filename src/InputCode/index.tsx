/**
* @author linhd
* @date 2024/8/16 16:33
* @description 验证码
*/
import React, {FunctionComponent, useEffect, useState, Fragment, ReactNode, useRef} from 'react';
import Button, {ButtonProps, IconButtonProps} from '../Button';
import AutoTips from '../AutoTips';
import {SplitButtonProps} from "../Button/SplitButton";
import MoreVert from "@para-ui/icons/MoreVert";
import {$prefixCls} from '../GlobalContext/constant';
import Dropdown, {Placement} from '../Dropdown';
import Tooltip from '../Tooltip';
import clsx from "clsx";
import useFormatMessage from "../GlobalContext/useFormatMessage";
import localeJson from "./lang";

import './index.scss';


export interface InputCodeProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;


    [name: string]: any;
}

interface ConstDataProps {

}

export const InputCode: FunctionComponent<InputCodeProps> = (props: InputCodeProps) => {
    const {
        className,
        style,
    } = props;
    const intl = useFormatMessage('InputCode', localeJson);

    const comRef = useRef<HTMLDivElement>(null);
    const constData = useRef<ConstDataProps>({})

    useEffect(() => {

    }, []);

    return (
        <div
            className={clsx(
                className,
                `${$prefixCls}-input-code`,
            )}
            style={style}
            ref={comRef}
        >

        </div>
    );
};

export default InputCode;
