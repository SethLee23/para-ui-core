/**
 * @author linhd
 * @date 2023/5/9 13:56
 * @description 复制文本
 */
import React, {FunctionComponent, ReactNode, useEffect, useRef, useState} from 'react';
import Copy from "@para-ui/icons/Copy";
import Check from "@para-ui/icons/Check";
import TextField, {TextFieldProps} from "../TextField";
import Label from "../Label";
import {$prefixCls} from "../GlobalContext/constant";
import './index.scss';

export interface CopyTextProps {
    className?: string;
    /**
     * 类型
     * 输入框：input
     * 文本：text
     * */
    type?: 'input' | 'text';
    /** 输入框Props */
    textFieldProps?: Omit<TextFieldProps, 'label'>;
    /** 标题 */
    label?: ReactNode;
    /** 显示值 输入框类型的，必须传string类型 */
    value?: ReactNode;
    /** 复制值 */
    copyValue?: string;
    /** 复制图标 */
    copyIcon?: ReactNode;
    /** 延时 */
    timeout?: number;
    /** 复制事件 */
    onCopy?: () => (Promise<string | void> | string | void);
}

interface ConstDataProps {
    timer?: NodeJS.Timeout;
    copySuccess?: boolean;
}

const CopyText: FunctionComponent<CopyTextProps> = (props: CopyTextProps) => {
    const {
        type = 'text',
        label,
        textFieldProps,
        value,
        copyValue,
        copyIcon,
        timeout = 300,
        onCopy
    } = props;
    const [copySuccess, setCopySuccess] = useState<boolean>(false); // 复制状态
    const [valueCom, setValueCom] = useState<string>(''); // 显示值 input使用
    const constData = useRef<ConstDataProps>({});

    useEffect(() => {
        return () => {
            clearTimeout(constData.current.timer);
        }
    }, [])

    useEffect(() => {
        if (props.type === 'input') setValueCom(value?.toString() || '');
    }, [value])

    // 复制事件
    const clickCopy = async () => {
        if (constData.current.copySuccess) return;
        let copyValueHand = copyValue || valueCom || value?.toString() || '';
        if (onCopy) {
            const backCopyVal = await onCopy();
            if (backCopyVal !== undefined) copyValueHand = backCopyVal;
        }
        const copyDom = document.createElement('input');
        copyDom.value = copyValueHand;
        document.body.appendChild(copyDom);
        copyDom.select();
        document.execCommand('copy');
        document.body.removeChild(copyDom);
        setCopySuccess(true);
        constData.current.copySuccess = true;
        constData.current.timer = setTimeout(() => {
            setCopySuccess(false);
            constData.current.copySuccess = false;
        }, timeout);
    }

    // 改变输入框
    const changeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValueCom(event.target.value);
        textFieldProps?.onChange?.(event);
    }

    // 复制图标
    const renderCopy = () => {
        let copyIconDom = copyIcon ? copyIcon : <Copy />;
        let str = 'copy-text-icon';
        if (copySuccess) {
            copyIconDom = <Check />;
            str += ' copy-text-icon-check';
        }
        return (
            <span className={str} onClick={clickCopy}>
                {copyIconDom}
            </span>
        )
    }

    // 输入框
    const handleInput = () => {
        return (
            <TextField
                className={'copy-text-input'}
                label={label}
                rightIcon={renderCopy()}
                value={valueCom}
                {...textFieldProps}
                onChange={changeInput}
            />
        )
    }

    // 文本
    const handleText = () => {
        return (
            <div className={'copy-text-text'}>
                {label && <Label label={label} />}
                {
                    value && (
                        <span className={'content'}>{value}</span>
                    )
                }
                {renderCopy()}
            </div>
        )
    }

    // 处理渲染内容
    const handleContent = () => {
        switch (type) {
            case 'input':
                return handleInput();
            case 'text':
                return handleText();
            default:
                return null;
        }
    }

    // 处理class名
    const handleClassName = () => {
        let str: string = `${$prefixCls}-copy-text`;
        return str;
    }

    return (
        <div className={handleClassName()}>
            {handleContent()}
        </div>
    )
}

export default CopyText;
