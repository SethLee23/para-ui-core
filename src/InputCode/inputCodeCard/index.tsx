/**
 * @author linhd
 * @date 2024/8/16 16:33
 * @description 验证码
 */
import React, {FunctionComponent, useEffect, useState, Fragment, ReactNode, useRef} from 'react'
import {$prefixCls} from '../../GlobalContext/constant';
import clsx from "clsx";
import useFormatMessage from "../../GlobalContext/useFormatMessage";
import localeJson from "../lang";
import HelperText, {HelperTextDetailProps} from "../../HelperText";
import {InputCodeCardProps} from "../index";
import './index.scss';

interface ConstDataProps {

}

export const InputCodeCard: FunctionComponent<InputCodeCardProps> = (props: InputCodeCardProps) => {
    const {
        className,
        style,
        size = 'large',
        cardNumber = 6,
        separator = '-',
        defaultValue,
        value,
        error = false,
        hideErrorDom,
        helperText,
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
                `${$prefixCls}-input-code ${$prefixCls}-input-code-card`,
            )}
            style={style}
            ref={comRef}
        >
            <div className={'tip'}>

            </div>
            <div className={'content'}>

            </div>
            {/* 错误提示 */}
            <HelperText
                className="input-number-error-text"
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default InputCodeCard;
