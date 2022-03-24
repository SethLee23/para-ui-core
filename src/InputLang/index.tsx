/**
 * @author linhd
 * @date 2021/8/30 16:00
 * @description 国际化输入框
 */
import React, {FunctionComponent, useState, useEffect, ReactNode, useMemo} from 'react';
import TextField from '../TextField';
import MultiBox from '../MultiBox';
import {LabelTooltipProps} from "../Label";
import Popover from '../Popover';
import Application from "@para-ui/icons/Application";
import {UUID, ArrayToObject, GetLanguage} from '@paraview/lib';
import './index.scss';

interface valueProps {
    [name: string]: string;
}

export interface InputLangProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 标题 */
    label?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 提示语 */
    placeholder?: string;
    /** 提示语key */
    placeholderKey?: string;
    /** 提示语value */
    placeholderValue?: string;
    /** 是否禁用 */
    disabled?: boolean;
    /** 是否错误模式 */
    error?: boolean;
    /** 错误文本 */
    helperText?: ReactNode;
    /** 是否必填 */
    required?: boolean;
    /** 弹出框样式class */
    popoverClassName?: string;
    /** 默认值 不受控 */
    defaultValue?: valueProps;
    /** 值 */
    value?: valueProps,
    /** 改变值 */
    onChange?: (val: valueProps) => void;
    /** 搜索提示语 */
    langList?: string[];
}

export const InputLang: FunctionComponent<InputLangProps> = (props: InputLangProps) => {
    const {
        className = '',
        style,
        label = '',
        labelTooltip,
        size = 'large',
        placeholder = '',
        placeholderKey = '',
        placeholderValue = '',
        error = false,
        helperText = '',
        required = false,
        popoverClassName,
        value,
        onChange,
        langList = ['zh', 'en'],
        disabled = false
    } = props;
    const [open, setOpen] = useState<boolean>(false); // 打开弹窗
    const [anchorEl, setAnchorEl] = useState<any>(null); // 弹窗定位元素
    const [classOne] = useState<string>('input-lang-' + UUID()); // 组件唯一class
    const [lang] = useState<string>(GetLanguage() || 'zh'); // 当前语言
    const [valueCom, setValueCom] = useState<valueProps>({});
    const [valueListLang, setValueListLang] = useState<valueProps[]>([]);

    useEffect(() => {
        if (props.defaultValue !== undefined) {
            handValue(props.defaultValue);
        }
    }, [])

    useEffect(() => {
        if (value !== undefined) {
            handValue(value);
        }
    }, [value])

    /**
     * 处理值
     */
    const handValue = (val: valueProps) => {
        const valueHand: any = {...val};
        if (valueHand[lang] === undefined) valueHand[lang] = '';
        const keyArr: string[] = Object.keys(valueHand);
        const arr: any[] = [];
        for (let i = 0, l = keyArr.length; i < l; i++) {
            const key: string = keyArr[i];
            const val: string = valueHand[key];
            if (key !== lang) arr.push({
                label: key,
                value: val
            })
        }
        setValueListLang(arr);
        setValueCom(valueHand);
    }

    /**
     * 改变当前语言
     * @param event
     */
    const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
        valueCom[lang] = event.target.value;
        const val: valueProps = {...valueCom};
        if (props.value === undefined) setValueCom(val);
        onChange && onChange(val);
    }

    /**
     * 改变弹窗语言值
     * @param val
     */
    const changeListLang = (val: any[]) => {
        setValueListLang([...val]);
    }

    /** 模糊搜索 */
    const fetchSuggestionsKey = (val: string, cb: (data: any[]) => void) => {
        const arr: any[] = [];
        const jsonMapping = ArrayToObject('label', valueListLang);
        for (let i = 0, l = langList.length; i < l; i++) {
            const item: string = langList[i];
            if (!jsonMapping[item] && item !== lang) arr.push({label: item, value: item});
        }
        cb(arr);
    }

    /** 点击国际化图标 */
    const clickAfter = () => {
        const dom: any = document.querySelector('.' + classOne + ' .text-field-content-after');
        setAnchorEl(dom);
        setOpen(true);
    }

    /** 关闭弹窗 */
    const handleClose = () => {
        setAnchorEl(null);
        setOpen(false);
        // 向外抛值
        const json: any = {};
        json[lang] = valueCom[lang];
        for (let i = 0, l = valueListLang.length; i < l; i++) {
            const item = valueListLang[i];
            if (item.label) json[item.label] = item.value || '';
        }
        if (props.value === undefined) setValueCom({...json});
        onChange && onChange({...json});
    }

    /** 当前语言 */
    const AddonBeforeMemo = useMemo(() => {
        return (
            <div>{lang}</div>
        )
    }, [lang])

    /** 加载更多语言 */
    const AddonAfterMemo = useMemo(() => {
        return (
            <div className="lang-list-icon">
                <Application />
            </div>
        )
    }, [])

    /** 处理弹出框className */
    const popoverHandClass = (): string => {
        let str: string = 'paraui-input-lang-popover';
        if (popoverClassName) str += ' ' + popoverClassName;
        return str;
    }

    /** 弹窗列表 */
    const LangListPopover = useMemo(() => {
        return (
            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                className={popoverHandClass()}
                classes={{paper: 'input-lang-popover-box'}}
            >
                <div className="input-lang-list">
                    <MultiBox
                        size={size}
                        disabled={disabled}
                        value={valueListLang}
                        onChange={changeListLang}
                        fetchSuggestionsKey={fetchSuggestionsKey}
                        placeholderKey={placeholderKey}
                        placeholderValue={placeholderValue}
                    />
                </div>
            </Popover>
        )
    }, [open, popoverClassName, valueListLang, placeholderKey, placeholderValue, lang, langList, size, disabled])

    /**
     * 处理class
     * @return {string}
     */
    const handClass = (): string => {
        let str: string = 'paraui-input-lang input-lang';
        str += ' ' + classOne;
        if (size) str += ' input-lang-' + size;
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            <TextField
                size={size}
                error={error}
                disabled={disabled}
                required={required}
                helperText={helperText}
                label={label}
                labelTooltip={labelTooltip}
                placeholder={placeholder}
                value={valueCom[lang]}
                addonAfter={AddonAfterMemo}
                addonBefore={AddonBeforeMemo}
                onClickAddonAfter={clickAfter}
                onChange={changeValue}
            />
            {LangListPopover}
        </div>
    );
}

export default InputLang;
