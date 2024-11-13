/**
 * @author linhd
 * @date 2024/8/16 16:33
 * @description 验证码
 */
import React, {FunctionComponent, useEffect, useState, Fragment, useRef} from 'react'
import {$prefixCls} from '../../GlobalContext/constant';
import clsx from "clsx";
import useFormatMessage from "../../GlobalContext/useFormatMessage";
import localeJson from "../lang";
import HelperText from "../../HelperText";
import TextField from "../../TextField";
import {InputCodeCardProps} from "../index";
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

export const InputCodeCard: FunctionComponent<InputCodeCardProps> = (props: InputCodeCardProps) => {
    const {
        className,
        style,
        type = 'card',
        size = 'large',
        cardNumber = 6,
        separator = '-',
        defaultValue,
        value,
        countdown = 60,
        refreshCountdown,
        error = false,
        hideErrorDom,
        helperText,
        sendText,
        inputProps,
        onChange,
        onFinish,
        onReset
    } = props;
    const intl = useFormatMessage('InputCode', localeJson);

    const [valueCom, setValueCom] = useState<string[]>(new Array(cardNumber).fill(''));
    const [countdownCom, setCountdownCom] = useState<number>(countdown);
    const [countdownLoading, setCountdownLoading] = useState<boolean>(false);
    const comRef = useRef<HTMLDivElement>(null);
    const constData = useRef<ConstDataProps>({
        countdown,
        countdownCom
    });

    constData.current.countdownCom = countdownCom;

    useEffect(() => {
        if (props.defaultValue !== undefined) {
            setValueCom(props.defaultValue);
        }
        onFocusDom(0);
        return () => {
            clearInterval(constData.current.timer);
        }
    }, []);

    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
    }, [value]);

    useEffect(() => {
        if (refreshCountdown !== undefined && refreshCountdown !== null) {
            startCountdown();
        }
    }, [refreshCountdown])

    // 倒计时
    const startCountdown = () => {
        clearInterval(constData.current.timer);
        constData.current.countdownCom = constData.current.countdown;
        setCountdownCom(constData.current.countdownCom);
        onFocusDom(0);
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

    // 得到焦点
    const onFocusDom = (index: number) => {
        if (!comRef.current) return;
        const inputDom: HTMLInputElement = comRef.current.querySelector(`.card-input-${index} input`)!;
        inputDom.focus();
    }

    const changeInput = (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
        let val = event.target.value.trim();
        val = val[val.length - 1] || '';
        valueCom[index] = val;
        if (props.value === undefined) {
            setValueCom([...valueCom])
        }
        onChange && onChange([...valueCom]);
        if (index === cardNumber - 1) {
            // 最后一个
            const str = valueCom.join('');
            if (str.length === cardNumber) onFinish && onFinish(str);
        } else {
            if (val !== '') onFocusDom(++index);
        }
    }

    const onKeydown = (index: number) => (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.keyCode === 8 && index !== 0 && (event.target as any)?.value === '') {
            onFocusDom(index - 1);
        }
    }

    const handleContent = () => {
        const evenNUmber = cardNumber % 2;
        return (
            <div className={'content-card'}>
                {
                    (new Array(cardNumber).fill(1)).map((item, index: number) => {
                        return (
                            <Fragment key={index}>
                                <TextField
                                    {...inputProps?.(index)}
                                    className={`card-input card-input-${index}`}
                                    error={error}
                                    hideErrorDom={true}
                                    value={valueCom[index]}
                                    onChange={changeInput(index)}
                                    onKeydown={onKeydown(index)}
                                />
                                {separator && evenNUmber === 0 && index + 1 === cardNumber / 2 && (
                                    <div className={'separator'}>{separator}</div>
                                )}
                            </Fragment>
                        )
                    })
                }
            </div>
        )
    }

    const onResetCom = async () => {
        if (constData.current.reqLoading) return;
        constData.current.reqLoading = true;
        const bol = await onReset?.();
        constData.current.reqLoading = false;
        if (bol) {
            startCountdown();
        }
    }

    return (
        <div
            className={clsx(
                className,
                `${$prefixCls}-input-code`,
                `${$prefixCls}-input-code-card`,
                `${$prefixCls}-input-code-card-${size}`,
                `${$prefixCls}-input-code-card-${type}`,
                {
                    [`${$prefixCls}-input-code-card-countdown`]: countdownLoading,
                    [`${$prefixCls}-input-code-card-error`]: error
                }
            )}
            style={style}
            ref={comRef}
        >
            {
                refreshCountdown !== undefined && refreshCountdown !== null && (
                    <div className={'tip'}>
                        <span>{sendText}</span>
                        {
                            countdownLoading ? (
                                <span>
                                    {intl({id: 'retrievedAgain'}, {
                                        second: <span className={'countdown'} key={'countdown'}>{countdownCom}</span>
                                    })}
                                </span>
                            ) : (
                                <span className={'reset-code'} onClick={onResetCom}>{intl({id: 'reset'})}</span>
                            )
                        }
                    </div>
                )
            }
            <div className={'content'}>
                {handleContent()}
                {/* 错误提示 */}
                <HelperText
                    error={error}
                    helperText={helperText}
                    hideErrorDom={hideErrorDom}
                />
            </div>
        </div>
    );
};

export default InputCodeCard;
