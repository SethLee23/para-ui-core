/**
 * @author linhd
 * @date 2024/8/16 16:33
 * @description 验证码
 */
import React, {FunctionComponent, useEffect, useState, Fragment, ReactNode, useRef} from 'react';
import {$prefixCls} from '../../GlobalContext/constant';
import clsx from "clsx";
import useFormatMessage from "../../GlobalContext/useFormatMessage";
import localeJson from "../lang";
import {HelperTextDetailProps} from "../../HelperText";
import {InputCodeInputProps} from "../index";
import './index.scss';

interface ConstDataProps {

}

export const InputCodeInput: FunctionComponent<InputCodeInputProps> = (props: InputCodeInputProps) => {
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

export default InputCodeInput;
