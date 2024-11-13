/**
 * @author linhd
 * @date 2024/8/16 16:33
 * @description 验证码
 */
import React, {FunctionComponent, useEffect, useState, useRef} from 'react';
import {$prefixCls} from '../../GlobalContext/constant';
import clsx from "clsx";
import useFormatMessage from "../../GlobalContext/useFormatMessage";
import localeJson from "../lang";
import HelperText from "../../HelperText";
import Label from "../../Label";
import TextField from "../../TextField";
import Button from "../../Button";
import AutoTips from "../../AutoTips";
import {InputCodeInputProps} from "../index";
import './index.scss';

interface ConstDataProps {
    /** 倒计时 */
    timer?: any;
    /** 倒计时初始时间 */
    countdown: number;
    /** 倒计时计时 */
    countdownCom: number;
    /** 请求loading */
    reqLoading?: boolean;
}

export const InputCodeInput: FunctionComponent<InputCodeInputProps> = (props: InputCodeInputProps) => {
    const {
        className,
        style,
        size,
        type = 'btnIntegrated',
        label,
        labelTooltip,
        placeholder,
        required,
        error = false,
        hideErrorDom,
        helperText,
        countdown = 60,
        defaultValue,
        value,
        onGetCode,
        getCodeWidth = '100px',
        inputProps,
        onChange
    } = props;
    const intl = useFormatMessage('InputCode', localeJson);

    const [valueCom, setValueCom] = useState<string>('');
    const [countdownCom, setCountdownCom] = useState<number>(countdown);
    const [countdownLoading, setCountdownLoading] = useState<boolean>(false);
    const comRef = useRef<HTMLDivElement>(null);
    const constData = useRef<ConstDataProps>({
        countdown,
        countdownCom
    });

    useEffect(() => {
        if (props.defaultValue !== undefined) {
            setValueCom(props.defaultValue);
        }
        return () => {
            clearInterval(constData.current.timer);
        }
    }, []);

    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
    }, [value]);

    // 倒计时
    const startCountdown = () => {
        clearInterval(constData.current.timer);
        constData.current.countdownCom = constData.current.countdown;
        setCountdownCom(constData.current.countdownCom);
        setCountdownLoading(true);
        constData.current.timer = setInterval(() => {
            constData.current.countdownCom--;
            setCountdownCom(constData.current.countdownCom);
            if (constData.current.countdownCom === 0) {
                clearInterval(constData.current.timer);
                setCountdownLoading(false);
            }
        }, 1000)
    }

    /** 处理标题 */
    const renderLabel = () => {
        if (label || required) {
            return (
                <Label
                    label={label}
                    required={required}
                    {...labelTooltip}
                />
            );
        }
    };

    /** 获取验证码事件 */
    const getCodeFunc = async () => {
        if (constData.current.reqLoading) return;
        constData.current.reqLoading = true;
        const bol = await onGetCode?.();
        constData.current.reqLoading = false;
        if (bol) {
            startCountdown();
        }
    }

    const handleCodeText = () => {
        if (countdownLoading) {
            return intl({id: 'secondCountdown'}, {second: countdownCom});
        }
        return intl({id: "getCode"});
    }

    /** 渲染输入框按钮 */
    const addonAfterRender = () => {
        if (type === 'btnSplit') return undefined;
        return (
            <div className={'get-code-input'} style={{width: getCodeWidth}} onClick={getCodeFunc}>
                <AutoTips>{handleCodeText()}</AutoTips>
            </div>
        )
    }

    /** 改变输入框 */
    const onChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value.trim();
        if (props.value === undefined) {
            setValueCom(val)
        }
        onChange && onChange(val);
    }

    /** 渲染内容 */
    const renderContent = () => {
        return (
            <div className={'content'}>
                <TextField
                    {...inputProps}
                    className={'content-input'}
                    size={size}
                    error={error}
                    hideErrorDom={true}
                    placeholder={placeholder}
                    addonAfter={addonAfterRender()}
                    value={valueCom}
                    onChange={onChangeInput}
                />
                {
                    type === 'btnSplit' && (
                        <Button
                            size={size}
                            className={'get-code'}
                            style={{width: getCodeWidth}}
                            disabled={countdownLoading}
                            onClick={getCodeFunc}>
                            <AutoTips>{handleCodeText()}</AutoTips>
                        </Button>
                    )
                }
            </div>
        )
    }

    return (
        <div
            className={clsx(
                className,
                `${$prefixCls}-input-code`,
                `${$prefixCls}-input-code-input`,
                `${$prefixCls}-input-code-input-${size}`,
                `${$prefixCls}-input-code-input-${type}`,
                {
                    [`${$prefixCls}-input-code-input-countdown`]: countdownLoading,
                    [`${$prefixCls}-input-code-input-error`]: error
                }
            )}
            style={style}
            ref={comRef}
        >
            {renderLabel()}
            {renderContent()}
            <HelperText
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default InputCodeInput;
