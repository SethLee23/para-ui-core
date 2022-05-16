/**
 * @author linhd
 * @date 2021/8/5 15:05
 * @description 输入框
 */
import React, {FunctionComponent, useState, useEffect, useRef, useMemo, ReactNode} from 'react';
import Tooltip from '../Tooltip';
import AutoTips from '../AutoTips';
import Loading from '../Loading';
import Label from '../Label';
import HelperText from '../HelperText';
import {TextFieldProps} from './index';
import {GlobalComProps} from "../ComBox/interface";
import Visibility from '@para-ui/icons/PreviewOpen';
import VisibilityOff from '@para-ui/icons/PreviewClose';
import CloseCircle from "@para-ui/icons/CloseCircle";
import {UUID} from '@paraview/lib';
import './index.scss'

// true:数值型的，false：非数值型
const IsNaN = (value: any): boolean => {
    return typeof value === 'number' && !isNaN(value);
}

export const TextFieldCom: FunctionComponent<TextFieldProps & GlobalComProps> = (props: TextFieldProps & GlobalComProps) => {
    const {
        className,
        style,
        size = 'large',
        labelMode = 'outside',
        placeholder = '',
        label = '',
        labelTooltip,
        disabled = false,
        multiline = false,
        required = false,
        labelSign,
        rows = 2,
        error = false,
        helperText = '',
        addonBefore = '',
        addonAfter = '',
        defaultValue,
        value,
        autoFocus = false,
        type = 'text',
        onClickIcon,
        rightIcon,
        showRightIcon = true,
        allowClear = false,
        limitLength,
        fetchSuggestions,
        selectPopoverClass,
        renderSelectItem,
        showSelectName = 'value',
        resize = true,
        onBlur,
        onFocus,
        onChange,
        onKeydown,
        onKeyUp,
        onEnter,
        onClickAddonBefore,
        onClickAddonAfter,
        onSelect,
        onClear,
        ...otherProps
    } = props;
    const [classSearchOne] = useState<string>('text-field-select-content-' + UUID()); // 唯一class
    const [showText, setShowText] = useState<boolean>(true); // 是否显示输入框lable,placeholder true显示
    const [valueCom, setValueCom] = useState<string | number | undefined>(''); // 组件值
    const [isFocus, setIsFocus] = useState<boolean>(false); // 是否得到焦点
    const [typeCom, setTypeCom] = useState<'text' | 'number' | 'password' | 'textarea'>('text');
    const [open, setOpen] = useState<boolean>(false); // 是否打开下拉框
    const [selectLoading, setSelectLoading] = useState<boolean>(false); // 下拉loading
    const [selectData, setSelectData] = useState<any[]>([]);
    //const [constData] = useState<ConstDataProps>({});
    const inputDom: any = useRef(null);
    const selectPosDom: any = useRef(null); // 下拉框定位元素

    useEffect(() => {
        if (props.defaultValue !== undefined) {
            setValueCom(props.defaultValue);
        }
    }, [])

    // 组件类型
    useEffect(() => {
        if (type !== typeCom) setTypeCom(type);
    }, [type])

    // 监听value
    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
    }, [value])

    // 监听组件值,判断是否显示placehold,label
    useEffect(() => {
        if (valueCom !== '' && valueCom !== undefined) setShowText(false);
        else setShowText(true);
    }, [valueCom])

    // 判断是否显示下拉
    useEffect(() => {
        if (!fetchSuggestions) return;
        setOpen(isFocus);
    }, [isFocus, fetchSuggestions])

    useEffect(() => {
        if (open) {
            window.addEventListener("keydown", keydownCom);
        } else {
            window.removeEventListener("keydown", keydownCom);
        }
        return () => {
            window.removeEventListener("keydown", keydownCom);
        }
    }, [open])

    useEffect(() => {
        // 失去焦点
        if (!isFocus && valueCom) {
            const val = handValueLimit(valueCom);
            if (val !== valueCom) {
                const e: any = {}
                e.target = inputDom.current;
                e.target.value = val;
                if (props.value === undefined) {
                    setValueCom(val);
                }
                props.onChange && props.onChange(e)
            }
        }
    }, [valueCom, isFocus])

    /**
     * 处理value值
     * 超出字符长度限制,截取符合长度内容,并且触发onchange事件
     * */
    const handValueLimit = (val: any) => {
        let valHand = val;
        if (IsNaN(props.limitLength) && val.toString().length > Number(props.limitLength)) {
            valHand = valHand.toString().substr(0, props.limitLength)
        }
        return valHand;
    }

    // 点击内标题 / placeholder
    const clickPlaceholder = () => {
        if (disabled) return;
        setShowText(false);
        const dom: any = inputDom && inputDom.current;
        dom.focus();
    }

    /**
     * 处理键盘事件 上/下
     * @param config
     * 例:
     * {
     *     selectDom: 外容器
     *     keyCode: 键盘code
     *     currentDom: 当前元素
     * }
     */
    const handKeydown = (config: { selectDom: any, keyCode: any, currentDom: any }) => {
        let {
            selectDom,
            keyCode,
            currentDom
        } = config;
        let brotherDom: any = currentDom;
        let type: string = 'nextSibling';
        let classSelectStr: string = '.text-field-select-content-item';
        if (keyCode === 38) { // 上
            type = 'previousSibling';
            classSelectStr = '.text-field-select-content-item:last-child';
        }
        if (brotherDom) {
            // 存在键盘上下的元素
            brotherDom = brotherDom[type];
            // 没有兄弟节点,去最后跟第一的节点
            if (!brotherDom) brotherDom = selectDom.querySelector(classSelectStr);
        } else {
            // 不存在,默认情况
            brotherDom = selectDom.querySelector('.text-field-select-content-item');
        }
        if (brotherDom) {
            brotherDom.classList.add("text-field-select-content-item-keydown");
            domClientTop(brotherDom, selectDom);
        }
    }

    /**
     * 设置当前上下选中的元素是否在当前可见页面里面
     * @param currentDom 当前元素
     * @param selectDom 外容器
     */
    const domClientTop = (currentDom: any, selectDom: any) => {
        const clientHeight: number = selectDom.clientHeight; // 可见区域的高度
        const top: number = currentDom.offsetTop + currentDom.clientHeight;
        const difference: number = top - clientHeight;
        if (difference > 0) {
            selectDom.scrollTop = difference;
        } else {
            selectDom.scrollTop = 0;
        }
    }

    /**
     * 键盘事件
     * @param e 键盘信息
     */
    const keydownCom = (e: any) => {
        const selectDom: any = document.querySelector('.' + classSearchOne);
        let currentDom: any = null;
        const keydownDom: any = selectDom.querySelector('.text-field-select-content-item-keydown');
        // 回车
        if (e.keyCode === 13) {
            if (keydownDom) {
                const val: any = keydownDom.dataset.val;
                clickSelectItem(JSON.parse(val))(e);
                const dom: any = inputDom && inputDom.current;
                dom.blur();
            }
        }
        if (keydownDom) {
            currentDom = keydownDom;
            keydownDom.classList.remove("text-field-select-content-item-keydown");
        }
        // 下
        if (e.keyCode === 40) {
            handKeydown({
                selectDom,
                keyCode: e.keyCode,
                currentDom
            })
        }
        // 上
        if (e.keyCode === 38) {
            handKeydown({
                selectDom,
                keyCode: e.keyCode,
                currentDom
            })
        }
    }

    /**
     * 失去焦点
     * @param event 失去焦点元素对象
     */
    const onBlurCom = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setIsFocus(false);
        if (event.target.value === '') setShowText(true);
        onBlur && onBlur(event as React.FocusEvent<HTMLInputElement>);
    }

    /**
     * 下拉搜索
     * @param val 搜索值
     */
    const fetchSuggestionsCom = (val: any) => {
        if (fetchSuggestions) {
            setSelectLoading(true);
            fetchSuggestions(val, (data: any[]) => {
                setSelectData(data || []);
                setSelectLoading(false);
            })
        }
    }

    /**
     * 得到焦点
     * @param event 得到焦点元素
     */
    const onFocusCom = (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setIsFocus(true);
        onFocus && onFocus(event as React.FocusEvent<HTMLInputElement>);
        fetchSuggestionsCom(event.target.value)
    }

    /**
     * 改变输入框
     * @param event 输入框元素
     */
    const onChangeCom = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const val: any = event.target.value;
        if (val) setShowText(false); // 有值不显示placehold,防止浏览器默认填充
        /*if (limitLength && val !== undefined && val !== '' && val.toString().length > limitLength) {
            return;
        }*/
        if (props.value === undefined) {
            setValueCom(val);
        }
        onChange && onChange(event as React.FocusEvent<HTMLInputElement>);
        fetchSuggestionsCom(event.target.value);
    }

    /**
     * 键盘按下事件
     * @param event 输入框元素
     */
    const onKeyDownCom = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (event.keyCode === 13) onEnter && onEnter(event as React.KeyboardEvent<HTMLInputElement>);
        onKeydown && onKeydown(event as React.KeyboardEvent<HTMLInputElement>);
    }

    /**
     * 键盘抬起事件
     * @param event 输入框元素
     */
    const onKeyUpCom = (event: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onKeyUp && onKeyUp(event as React.KeyboardEvent<HTMLInputElement>);
    }

    /**
     * 点击图标
     * @param event 图标元素
     */
    const onClickRightIcon = (event: React.PointerEvent<HTMLSpanElement>) => {
        if (type === 'password') {
            if (typeCom === 'text') {
                setTypeCom('password');
            }
            if (typeCom === 'password') {
                setTypeCom('text');
            }
        }
        onClickIcon && onClickIcon(event);
    }

    const handValue = () => {
        if (props.value === undefined) return valueCom;
        return value;
    }

    // 关闭下拉
    const onCloseSelect = () => {
        setOpen(false);
    }

    // 处理下拉框样式
    const handleClassPopover = () => {
        let str: string = 'paraui-text-field-select paraui-scrollbar-small';
        if (size) str += ' paraui-text-field-select-' + size;
        if (selectPopoverClass) str += ' ' + selectPopoverClass;
        if (selectData.length > 0) str += ' paraui-text-field-select-data';
        return str;
    }

    // 点击下拉
    const clickSelectItem = (item: any) => (e: any) => {
        onSelect && onSelect(item)
    }

    // 限制长度
    const limitMemo = useMemo(() => {
        return <>
            {
                IsNaN(limitLength) &&
                <span
                    className="length-limit">{(valueCom ? valueCom.toString().length : 0) + '/' + limitLength}</span>
            }
        </>
    }, [limitLength, valueCom])

    // 图标
    const rightIconMemo = useMemo(() => {
        const rightIconFunc = () => {
            return (
                rightIcon ? rightIcon : (
                    // 只有密码模式有默认图标
                    type === 'password' ? (typeCom === 'password'
                        ? <VisibilityOff /> : <Visibility />) : null
                )
            )
        }
        const rightIconContent: ReactNode = rightIconFunc();
        return <>
            {
                showRightIcon && rightIconContent && (
                    <span className={type === 'password' ? 'right-icon right-icon-password' : 'right-icon'}
                        onClick={onClickRightIcon}>
                       {rightIconContent}
                    </span>
                )
            }
        </>
    }, [showRightIcon, rightIcon, type, typeCom, onClickIcon])

    // 输入框
    const renderInputDom = () => {

        if (multiline) {
            return <textarea
                ref={inputDom}
                rows={rows}
                value={handValue()}
                onBlur={onBlurCom}
                onFocus={onFocusCom}
                onChange={onChangeCom}
                onKeyDown={onKeyDownCom}
                onKeyUp={onKeyUpCom}
                disabled={disabled}
                {...otherProps}
            />
        }
        return <input
            ref={inputDom}
            type={typeCom}
            value={handValue()} //中文输入问题
            onBlur={onBlurCom}
            onFocus={onFocusCom}
            onChange={onChangeCom}
            onKeyDown={onKeyDownCom}
            onKeyUp={onKeyUpCom}
            disabled={disabled}
            {...otherProps}
        />
    }

    // 点击清楚按钮
    const clickClean = () => {
        const target: any = inputDom.current;
        target.value = '';
        if (props.value === undefined) {
            setValueCom('');
        }
        onChange && onChange({target} as any);
        fetchSuggestionsCom('');
        onClear && onClear();
    }

    // 清空内容
    const clearRender = () => {
        if (handValue() && !disabled && allowClear) {
            return (
                <span className="clean-up-icon" onClick={clickClean}>
                <CloseCircle />
            </span>
            )
        }
    }

    // 中间主体
    const contentMemo = useMemo(() => {
        const handPlaceholderCon = () => {
            if (labelMode === 'outside') return placeholder;
            return (
                <>
                    {label || placeholder}
                    {required && <span className="text-field-required">*</span>}
                    {labelSign && <span>{labelSign}</span>}
                </>
            )
        }
        return (
            <div className="text-field-content-within" ref={selectPosDom}>
                <div className="text-field-content-within-input">
                    {renderInputDom()}
                    {
                        showText && !isFocus && (
                            <span className="text-field-label-placeholder" onClick={clickPlaceholder}>
                               {handPlaceholderCon()}
                            </span>
                        )
                    }
                </div>
                {/* 清空内容 */}
                {clearRender()}
                {/* 限制长度 */}
                {limitMemo}
                {/* 图标 */}
                {rightIconMemo}
            </div>
        )
    }, [showText, isFocus, autoFocus, typeCom, valueCom, limitMemo, rightIconMemo, labelMode, placeholder,
        label, disabled, multiline, rows, otherProps, onChange, fetchSuggestions, onClickIcon, allowClear, onClear])

    // 搜索下拉内容
    const selectContentMemo = useMemo(() => {
        const handSelectContentClass = () => {
            let str: string = 'text-field-select-content';
            if (selectLoading) str += ' text-field-select-content-loading';
            if (classSearchOne) str += ' ' + classSearchOne;
            return str;
        }
        const handText = (item: any) => {
            if (typeof item === 'object' && item !== null) {
                return item[showSelectName]
            }
            return item;
        }
        return (
            <div className={handSelectContentClass()}
                style={{width: (selectPosDom && selectPosDom.current ? selectPosDom.current.offsetWidth : 0) + 'px'}}
            >
                {
                    selectData && selectData.map((item: any, index: number) => {
                        return (
                            <div
                                className="text-field-select-content-item"
                                key={index}
                                onMouseDown={clickSelectItem(item)}
                                data-val={JSON.stringify(item)}
                            >
                                {renderSelectItem ? renderSelectItem(item) :
                                    <AutoTips>{handText(item)}</AutoTips>}
                            </div>
                        )
                    })
                }
                {selectLoading && <Loading />}
            </div>
        )
    }, [selectPosDom, open, selectData, renderSelectItem,
        showSelectName, onSelect, selectLoading, classSearchOne])

    // 带有搜索的中间主体
    const searchContentMemo = useMemo(() => {
        return (
            <Tooltip
                open={open}
                title={selectContentMemo}
                onClose={onCloseSelect}
                arrow={false}
                interactive={true}
                disableFocusListener={true}
                disableHoverListener={true}
                disableTouchListener={true}
                placement={"bottom-start"}
                boundariesElement={window}
                classes={{
                    popper: handleClassPopover()
                }}
            >
                {contentMemo}
            </Tooltip>
        )
    }, [showText, isFocus, autoFocus, typeCom, valueCom, limitMemo, rightIconMemo, labelMode, placeholder, label,
        disabled, multiline, rows, otherProps, onChange, fetchSuggestions, onSelect, selectPosDom, open,
        selectPopoverClass, size, onClickIcon, selectData, allowClear, onClear])

    // 外标题
    const outSideMemo = useMemo(() => {
        const showTag: boolean = Boolean(required || labelSign || label);
        if (labelMode === 'outside' && showTag) {
            const handLabelClass = () => {
                let str = 'text-field-label';
                if (labelTooltip && labelTooltip.className) {
                    str += ' ' + labelTooltip.className
                }
                return str;
            }
            return (
                <Label
                    label={label}
                    required={required}
                    labelSign={labelSign}
                    {...labelTooltip}
                    className={handLabelClass()}
                />
            )
        }
        return null;
    }, [labelMode, label, labelSign, required, labelTooltip])

    // 处理class
    const handClass = (): string => {
        let str: string = 'paraui-text-field';
        str += ' text-field';
        if (size && !multiline) str += ' text-field-' + size;
        if (className) str += ' ' + className;
        if (error) str += ' text-field-error';
        if (isFocus) str += ' text-field-focus';
        if (disabled) str += ' text-field-disabled';
        if (multiline) str += ' text-field-multiline';
        if (IsNaN(props.limitLength)) str += ' text-field-limit-length';
        if (IsNaN(props.limitLength) && valueCom && ((valueCom.toString()).length > Number(props.limitLength))) str += ' text-field-limit';
        if (resize) str += ' text-field-resize';
        if (handValue()) str += ' text-field-value';
        if (allowClear) str += ' text-field-allow-clear';
        return str;
    }

    // 点击前缀
    const clickBefore = (event: React.MouseEvent<HTMLDivElement>) => {
        onClickAddonBefore && onClickAddonBefore(event);
    }

    // 点击后缀
    const clickAfter = (event: React.MouseEvent<HTMLDivElement>) => {
        onClickAddonAfter && onClickAddonAfter(event);
    }

    return (
        <div className={handClass()} style={style}>
            {outSideMemo}
            <div className="text-field-content">
                {/* 头 */}
                {
                    addonBefore &&
                    <div className="text-field-content-before" onClick={clickBefore}>{addonBefore}</div>
                }
                {/* 中 */}
                {fetchSuggestions ? searchContentMemo : contentMemo}
                {/* 尾 */}
                {
                    addonAfter && <div className="text-field-content-after" onClick={clickAfter}>{addonAfter}</div>
                }
            </div>
            {/* 错误提示 */}
            <HelperText className="text-field-error-text" error={error} helperText={helperText} />
        </div>
    );
}

export default TextFieldCom;
