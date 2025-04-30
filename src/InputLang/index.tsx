/**
 * @author linhd
 * @date 2021/8/30 16:00
 * @description 国际化输入框
 */
import React, {FunctionComponent, useState, useEffect, ReactNode, useMemo, useRef} from 'react';
import TextField, {TextFieldProps} from '../TextField';
import HelperText, {HelperTextDetailProps} from '../HelperText';
import MultiBox from '../MultiBox';
import AutoTips from '../AutoTips';
import {LabelTooltipProps} from '../Label';
import Popover from '../Popover';
import Internet from '@para-ui/icons/Internet';
import {ArrayToObject, GetLanguage} from '@paraview/lib';
import {$prefixCls} from '../GlobalContext/constant';
import {TooltipProps} from '../Tooltip';
import useGlobalProps from "../Hooks/useGlobalProps";
import './index.scss';

interface valueProps {
    [name: string]: string;
}

export interface InputLangProps extends HelperTextDetailProps {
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
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    /** 是否必填 */
    required?: boolean;
    /** 弹出框样式class */
    popoverClassName?: string;
    /** 默认值 不受控 */
    defaultValue?: string | valueProps;
    /** 值 */
    value?: string | valueProps;
    /** 长度限制 */
    limitLength?: number;
    /** 改变值 */
    onChange?: (val: string | valueProps) => void;
    /** 语言列表 */
    langList?: (string | { label: string; value: string })[];
    /** 默认语种 */
    defaultLang?: string;
    /** 禁用增加 */
    disabledAdd?: boolean;
    /** 禁用删除 */
    disabledDelete?: boolean;
    /** 禁用key */
    disabledKey?: boolean | string[];
    /** 输出类型 */
    typeOutput?: 'string' | 'object';
    /** i18n标识 */
    i18n?: boolean;
}

interface ConstDataProps {
    /** 当前语言 */
    lang: string;
    /** valueCom */
    valueCom: valueProps;
    /** 禁用删除 */
    disabledDelete?: boolean;
    /** 语言列表 key mapping */
    langMapping: {
        [name: string]: { label: string; value: string };
    };
    /** 语言列表 label mapping */
    langLabelMapping: {
        [name: string]: { label: string; value: string };
    };
    /** 输出类型 默认object */
    typeOutput?: 'string' | 'object';
    /** i18n标识 输出类型为string，无默认值：undefined */
    i18n?: boolean;
    _i18n?: any;
}

export const InputLang: FunctionComponent<InputLangProps> = (props: InputLangProps) => {
    const {
        className,
        style,
        label,
        labelTooltip,
        size = 'large',
        placeholder,
        placeholderKey,
        placeholderValue,
        error = false,
        hideErrorDom,
        helperText = '',
        required = false,
        popoverClassName,
        value,
        onChange,
        langList = ['zh', 'en'],
        limitLength,
        disabled = false,
        disabledTooltip,
        defaultLang,
        disabledDelete,
        disabledAdd,
        disabledKey,
        typeOutput = 'object',
        i18n
    } = useGlobalProps<InputLangProps>(props, 'InputLang');
    const [open, setOpen] = useState<boolean>(false); // 打开弹窗
    const [lang, setLang] = useState<string>(GetLanguage() || 'zh'); // 当前语言
    const [langMapping, setLangMapping] = useState<{ [name: string]: { label: string; value: string } }>({});
    const [valueCom, setValueCom] = useState<valueProps>({});
    const [valueListLang, setValueListLang] = useState<valueProps[]>([]); // 多值框值
    const constData = useRef<ConstDataProps>({
        lang,
        valueCom,
        langMapping: {},
        langLabelMapping: {}
    });
    const refDom = useRef<HTMLDivElement>(null);
    constData.current.lang = lang;
    constData.current.disabledDelete = disabledDelete;
    constData.current.typeOutput = typeOutput;
    constData.current.i18n = typeOutput === "string" && i18n === undefined ? true : i18n;

    useEffect(() => {
        if (props.defaultValue !== undefined) {
            handValue(props.defaultValue);
        }
    }, []);

    useEffect(() => {
        if (value !== undefined) {
            handValue(value);
        }
    }, [value]);

    useEffect(() => {
        if (defaultLang !== undefined) {
            setLang(defaultLang);
            constData.current.lang = defaultLang;
            handValue();
        }
    }, [defaultLang]);

    useEffect(() => {
        if (langList) {
            const obj: { [name: string]: { label: string; value: string } } = {};
            const objLabel: { [name: string]: { label: string; value: string } } = {};
            for (let i = 0, l = langList.length; i < l; i++) {
                const item = langList[i];
                if (typeof item === 'string') {
                    obj[item] = {
                        label: item,
                        value: item
                    };
                    objLabel[item] = {
                        label: item,
                        value: item
                    };
                } else {
                    obj[item.value] = item;
                    objLabel[item.label] = item;
                }
            }
            constData.current.langMapping = obj;
            constData.current.langLabelMapping = objLabel;
            setLangMapping(obj);
            handValue();
        }
    }, [props.langList]);

    /**
     * 处理值
     */
    const handValue = (val?: string | valueProps) => {
        let jsonVal: valueProps | undefined
        if (val) {
            try {
                if (typeof val === "string") jsonVal = JSON.parse(val);
                else jsonVal = val || {};
            } catch (e) {
                jsonVal = {}
            }
            if (constData.current.i18n === true) {
                constData.current._i18n = jsonVal!._i18n || 1;
                delete jsonVal!._i18n;
            }
        }
        const valueCopy: valueProps = {...(jsonVal || constData.current.valueCom)};
        const arr: valueProps[] = [];
        const json: { [name: string]: boolean } = {};
        if (constData.current.disabledDelete) {
            const keyArr: string[] = Object.keys(constData.current.langMapping) || [];
            for (let i = 0, l = keyArr.length; i < l; i++) {
                const keyItem: any = constData.current.langMapping[keyArr[i]] || {};
                const key: string = keyItem.value;
                const label: string = keyItem.label;
                const val: string = valueCopy[key];
                if (key !== constData.current.lang) {
                    json[key] = true;
                    arr.push({
                        label: label,
                        value: val || ''
                    });
                }
            }
        }
        const valueCopyArr = Object.keys(valueCopy);
        for (let i = 0, l = valueCopyArr.length; i < l; i++) {
            const key = valueCopyArr[i];
            const item = valueCopy[key];
            // 不存在设置过，且不是当前语言
            if (!json[key] && key !== constData.current.lang) {
                const itemDetail = constData.current.langMapping[key] || {};
                arr.push({
                    label: itemDetail.label || key,
                    value: item || ''
                });
            }
        }
        constData.current.valueCom = {...valueCopy};
        setValueListLang(arr);
        setValueCom(valueCopy);
    };

    /**
     * 向外抛值
     * */
    const outValue = (val: valueProps) => {
        let valHand: string | valueProps = {...val};
        if (props.value === undefined) {
            constData.current.valueCom = {...valHand};
            setValueCom(valHand);
        }
        if (constData.current.typeOutput === 'string') {
            try {
                if (constData.current.i18n === true) {
                    valHand._i18n = constData.current._i18n || 1;
                }
                valHand = JSON.stringify(valHand);
            } catch (e) {

            }
        }
        onChange && onChange(valHand);
    };

    /**
     * 改变当前语言
     * @param event
     */
    const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
        valueCom[lang] = event.target.value;
        const val: valueProps = {...valueCom};
        outValue(val);
    };

    /**
     * 改变弹窗语言值
     * @param val
     */
    const changeListLang = (val: valueProps[]) => {
        setValueListLang([...val]);
    };

    /** 模糊搜索 */
    const fetchSuggestionsKey = (val: string, cb: (data: any[]) => void) => {
        const arr: any[] = [];
        const jsonMapping = ArrayToObject('label', valueListLang);
        for (let i = 0, l = langList.length; i < l; i++) {
            let item = langList[i];
            if (typeof item === 'object') {
                item = item.label;
            }
            if (!jsonMapping[item] && item !== (langMapping[lang]?.label || lang))
                arr.push({label: item, value: item});
        }
        cb(arr);
    };

    /** 点击国际化图标 */
    const clickRight = () => {
        setOpen(true);
    };

    /** 关闭弹窗 */
    const handleClose = (bol?: boolean) => {
        if (bol) return;
        setOpen(false);
        // 向外抛值
        const json: valueProps = {};
        json[lang] = valueCom[lang] || '';
        for (let i = 0, l = valueListLang.length; i < l; i++) {
            const item = valueListLang[i];
            const label: string = constData.current.langLabelMapping[item.label]?.value || item.label || '';
            if (label.trim() !== '') json[label] = item.value || '';
        }
        outValue(json);
    };

    /** 当前语言 */
    const AddonBeforeMemo = () => {
        return (
            <div className={'lang-key'}>
                <AutoTips tipMaxWidth={'none'}>{langMapping[lang]?.label || lang}</AutoTips>
            </div>
        );
    };

    /** 加载更多语言 */
    const RightIcon = useMemo(() => {
        return (
            <div className="lang-list-icon">
                <Internet />
            </div>
        );
    }, []);

    /** 处理弹出框className */
    const popoverHandClass = (): string => {
        let str: string = `${$prefixCls}-input-lang-popover`;
        if (popoverClassName) str += ` ${popoverClassName}`;
        if (disabledAdd) str += ` ${$prefixCls}-input-lang-popover-disabled-add`;
        if (disabledDelete) str += ` ${$prefixCls}-input-lang-popover-disabled-delete`;
        return str;
    };

    const handleDisabled = () => {
        if (disabled === true) return true;
        const arr: { [name: string]: boolean }[] = [];
        if (disabledKey) {
            const bol = typeof disabledKey === 'object';
            for (let i = 0, l = valueListLang.length; i < l; i++) {
                const label: string = valueListLang[i].label || '';
                const labelDetail = constData.current.langLabelMapping[label] || {};
                if (bol) {
                    arr.push({
                        [label]: disabledKey.indexOf(labelDetail.value || label) !== -1
                    });
                } else {
                    if (label.trim() !== '') {
                        arr.push({
                            [label]: true
                        });
                    }
                }
            }
        }
        return arr;
    };

    const valueOtherProps = (index: number, val: string) => {
        const obj: TextFieldProps = {};
        if (limitLength) obj.limitLength = limitLength;
        return obj;
    }

    /** 弹窗列表内容 */
    const langListPopoverContent = () => {
        return (
            <div className="input-lang-list">
                <MultiBox
                    className={'input-lang-multi-box'}
                    size={size}
                    disabled={handleDisabled()}
                    value={valueListLang}
                    onChange={changeListLang}
                    fetchSuggestionsKey={fetchSuggestionsKey}
                    placeholderKey={placeholderKey}
                    placeholderValue={placeholderValue || placeholder}
                    valueOtherProps={valueOtherProps}
                />
            </div>
        );
    };

    /**
     * 处理class
     * @return {string}
     */
    const handClass = (): string => {
        let str: string = `${$prefixCls}-input-lang`;
        if (size) str += ` ${$prefixCls}-input-lang-${size}`;
        if (error) str += ` ${$prefixCls}-input-lang-error`;
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
            ref={refDom}
        >
            <Popover
                placement={'bottom-end'}
                visible={open}
                content={langListPopoverContent()}
                onVisibleChange={handleClose}
                overlayClassName={popoverHandClass()}
                maxWidth={'none'}
                overlayInnerStyle={{
                    minWidth: '440px',
                    width: `${refDom.current?.offsetWidth}px`
                }}
            >
                <TextField
                    className={'input-lang-text-field'}
                    size={size}
                    error={error}
                    disabled={disabled}
                    disabledTooltip={disabledTooltip}
                    required={required}
                    label={label}
                    labelTooltip={labelTooltip}
                    placeholder={placeholder}
                    value={valueCom[lang] || ''}
                    rightIcon={RightIcon}
                    addonBefore={AddonBeforeMemo()}
                    hideErrorDom={true}
                    limitLength={limitLength}
                    onClickIcon={clickRight}
                    onChange={changeValue}
                />
            </Popover>
            <HelperText
                className="input-lang-error-text"
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default InputLang;
