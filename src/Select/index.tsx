/**
 * @author linhd
 * @date 2021/8/5 15:07
 * @description 下拉框
 */
import React, {FunctionComponent, ReactNode, useEffect, useMemo, useRef, useState} from 'react';
import Empty, {EmptyProps} from '../Empty';
import Label, {LabelTooltipProps} from '../Label';
import Dropdown from '../Dropdown';
import {DeepClone, UUID} from '@paraview/lib';
import GlobalContext from '@para-ui/core/GlobalContext';
import CloseIcon from '@para-ui/icons/Close';
import CloseCircleF from '@para-ui/icons/CloseCircleF';
import Down from '@para-ui/icons/Down';
import Check from '@para-ui/icons/Check';
import Search from '@para-ui/icons/Search';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import AutoTips from '../AutoTips';
import Loading from '../Loading';
import Popover from '../Popover';
import Tooltip, {TooltipProps} from '../Tooltip';
import HelperText, {HelperTextDetailProps} from '../HelperText';
import useGlobalProps from '../Hooks/useGlobalProps';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface SelectProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 是否显示下拉 */
    showSelect?: boolean;
    /** 是否显示清空按钮 */
    allowClear?: boolean;
    /** 空状态属性 */
    emptyProps?: EmptyProps;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 标题模式 outside外,inside内 */
    labelMode?: 'outside' | 'inside';
    /** 标题 */
    label?: ReactNode;
    /** 标题提示 */
    labelSign?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 提示语 */
    placeholder?: ReactNode;
    /** 搜索提示语 */
    searchPlaceholder?: string;
    /** 是否禁用 */
    disabled?: boolean | any[];
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    /** 是否多选 */
    multiple?: boolean;
    /** 是否必填 */
    required?: boolean;
    /** 下拉选项 {label: ReactNode, value: any, children: any[]}*/
    list: any[];
    /**
     * 自定义渲染
     * item: 当前想数据
     * type: true 下拉选项 false 已选项 more: 更多选项
     * */
    renderContent?: (item: any, type: boolean | 'more') => ReactNode;
    /** 下拉选中是否有图标, 默认有 */
    selectCheckIcon?: boolean;
    /** 显示名字段 */
    showName?: string;
    /** 取值字段 */
    showValue?: string;
    /** 下级字段 */
    childrenName?: string;
    /** 默认值 不受控 */
    defaultValue?: any;
    /** 选中值 多选时为数组 单选单值 受控 */
    value?: any;
    /** 超出换行 */
    overLine?: boolean;
    /** 是否有搜索 */
    search?: boolean;
    /** 搜索框的props, input的所有属性 */
    searchInputProps?: { [name: string]: any };
    /** 可输入回车 */
    input?: boolean;
    /** 搜索模块 */
    searchModel?: 'outside' | 'inside';
    /** 下拉框className */
    selectPopoverClassName?: string;
    /** 更多className */
    morePopoverClassName?: string;
    /** 返回输入建议的方法，仅当你的输入建议数据 resolve 时，通过调用 callback(data:[]) 来返回它 */
    fetchSuggestions?: (val: string, cb: (data: any[]) => void) => void;
    /** 改变值 */
    onChange?: (val: any, e: any) => void;
    /** 全局回车事件 */
    onEnter?: (val: any) => void;
    /** 搜索框输入框回车事件 */
    onEnterInput?: (val: string) => void;
    /** 点击清空内容回调 */
    onClear?: () => void;
    /** 浮层渲染容器，默认body */
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    /** 失去焦点改变值 */
    blurChangeValueBol?: boolean;

    [name: string]: any;
}

/**
 * 计算文本长度
 * @param fontSize 字体大小
 * @param fontFamily 字体类型
 * @param text 文本
 */
const textSize = (fontSize: string, fontFamily: string, text: string) => {
    const span = document.createElement('span');
    span.id = 'referenceSpan';
    const result: any = {};
    result.width = span.offsetWidth;
    result.height = span.offsetHeight;
    span.style.visibility = 'hidden';
    span.style.fontSize = fontSize;
    span.style.fontFamily = fontFamily;
    span.style.display = 'inline-block';
    const isExists = document.getElementById('referenceSpan');
    if (isExists) {
        document.body.removeChild(isExists);
    }
    document.body.appendChild(span);
    if (typeof span.textContent !== 'undefined') {
        span.textContent = text;
    } else {
        span.innerText = text;
    }
    result.width = parseFloat(window.getComputedStyle(span).width) - result.width;
    result.height = parseFloat(window.getComputedStyle(span).height) - result.height;
    document.body.removeChild(span);
    return result;
};

const useDidMountEffect = (func: Function, deps: React.DependencyList | undefined) => {
    const didMount = React.useRef(false);

    React.useEffect(() => {
        if (didMount.current) func();
        else didMount.current = true;
        // eslint-disable-next-line
    }, deps);
};

const Select: FunctionComponent<SelectProps> = (props: SelectProps) => {
    const {
        className,
        style,
        showSelect = true,
        allowClear = false,
        emptyProps,
        size = 'large',
        labelMode = 'outside',
        labelTooltip,
        placeholder = '',
        searchPlaceholder,
        label = '',
        input = false,
        disabled = false,
        disabledTooltip,
        multiple = false,
        required = false,
        labelSign,
        error = false,
        hideErrorDom,
        helperText = '',
        list,
        showName = 'label',
        showValue = 'value',
        childrenName = 'children',
        value,
        onChange,
        overLine = false,
        search = false,
        searchModel = 'inside',
        selectPopoverClassName,
        morePopoverClassName,
        fetchSuggestions,
        searchInputProps,
        onEnter,
        onEnterInput,
        onClear,
        getPopupContainer,
        renderContent,
        selectCheckIcon = true,
        blurChangeValueBol = false
    } = useGlobalProps<SelectProps>(props, 'Select');

    /**
     * 处理初始化数据,让list支持传入字符串
     * 把数组转换成,组件能接收的格式
     * */
    const handList = (arr: any[] = []) => {
        const handArr: any[] = [];
        for (let i = 0, l = arr.length; i < l; i++) {
            const item: any = arr[i];
            if (typeof item === 'object' && item !== null) {
                handArr.push(item);
            } else {
                const obj: any = {};
                obj[showName] = item;
                obj[showValue] = item;
                handArr.push(obj);
            }
        }
        return handArr;
    };

    const handleInitValue = () => {
        let valArr: any[] = []
        if (props.defaultValue !== undefined) {
            if (props.multiple) { // 多选
                valArr = DeepClone(props.defaultValue || []);
            } else { // 单选
                valArr = props.defaultValue === '' ? [] : [props.defaultValue];
            }
        }
        if (value !== undefined) {
            if (multiple) { // 多选
                valArr = DeepClone(value || []);
            } else { // 单选
                valArr = value === '' ? [] : [value];
            }
        }
        return valArr;
    }

    const handleIntlList = () => {
        const listHand: any[] = handList(list);
        const json: any = {};
        for (let i = 0, l = listHand.length; i < l; i++) {
            const item: any = listHand[i];
            if (item[childrenName] && item[childrenName].length > 0) {
                const childArr: any = item[childrenName];
                for (let j = 0, k = childArr.length; j < k; j++) {
                    const childItem: any = childArr[j];
                    const key: any = childItem[showValue];
                    json[key] = childItem;
                }
            } else {
                const key: any = item[showValue];
                json[key] = item;
            }
        }
        return json;
    }

    const posDom: any = useRef(null);
    const [classOne] = useState<string>(`${$prefixCls}-select-${UUID()}`); // 唯一class
    const [classOneSelect] = useState<string>(`select-popover-${UUID()}`); // 唯一class
    const [open, setOpen] = useState<boolean>(false); // 是否打开下拉框
    const [showText, setShowText] = useState<boolean>(false); // 是否显示lable,placeholder, true不显示
    const [valueCom, setValueCom] = useState<any[]>(handleInitValue()); // 值
    const [listCom, setListCom] = useState<any[]>([]); // 下拉框渲染
    const [listJson, setListJson] = useState<any>(handleIntlList()); // 下拉选项对象
    const [morePos, setMorePos] = useState<number | null>(null); // 超出在原始位置
    const [openMore, setOpenMore] = useState<boolean>(false); // 显示更多
    const [searchValue, setSearchValue] = useState<string>(''); // 搜索值
    const [overLineCom, setOverLineCom] = useState<boolean>(false); // 超出是否换行
    const [loading, setLoading] = useState<boolean>(false); // 下拉加载loading
    const [emptyBol, setEmptyBol] = useState<boolean>(false); // 延迟显示空状态
    const textDom: any = useRef(null);
    const [constData] = useState<any>({}); // 不变的常量 多行 不换行定时器  搜索定时器
    const {language, locale} = React.useContext(GlobalContext);
    const intl = useFormatMessage('Select', localeJson);

    constData.valueCom = [...valueCom];
    constData.listCom = listCom;
    constData.searchModel = searchModel;
    constData.openMore = openMore;

    useEffect(() => {
        return () => {
            clearTimeout(constData.searchTimer);
            clearTimeout(constData.timer);
            clearTimeout(constData.scrollTimer);
            clearTimeout(constData.dropDownTimer);
        };
    }, []);

    // 赋值value
    useDidMountEffect(() => {
        if (value !== undefined) {
            if (multiple) {
                // 多选
                setValueCom(DeepClone(value || []));
            } else {
                // 单选
                setValueCom(value === '' ? [] : [value]);
            }
        }
    }, [value, multiple]);

    useEffect(() => {
        changeSize();
    }, [valueCom, value]);

    // 判断组件超出是换行,还是不换行
    useEffect(() => {
        if (searchModel === 'outside') {
            if (multiple) return setOverLineCom(true); // 多选,输入框在框里面,超出必须换行
            //return setOverLineCom(false); // 单选不换行
        }
        setOverLineCom(overLine);
    }, [overLine, searchModel, multiple, input]);

    // 计算下拉选项,处理下拉选项json
    useDidMountEffect(() => {
        setListJson(handleIntlList());
    }, [list]);

    // 多行,不换行计算
    useEffect(() => {
        // 多行不换行计算
        if (!overLineCom && multiple) {
            window.addEventListener('resize', changeSize);
        } else {
            //setMorePos(constData.valueCom.length)
            window.removeEventListener('resize', changeSize);
        }
        return () => {
            window.removeEventListener('resize', changeSize);
        };
    }, [overLineCom, multiple]);

    // 计算是否显示label,placehold
    useEffect(() => {
        if (valueCom && valueCom.length > 0) {
            setShowText(true); // 有值不显示label,placehold
        } else {
            setShowText(false);
            if (searchModel === 'outside') {
                setShowText(searchValue !== '');
            }
        }
    }, [search, searchValue, searchModel, valueCom, input]);

    // 筛选下拉框数据
    useEffect(() => {
        if (!open) return;
        setLoading(true);
        if (props.fetchSuggestions) {
            props.fetchSuggestions(searchValue, (data: any[]) => {
                const listHand: any[] = handList(data);
                handSelectList(listHand, true);
                setLoading(false);
            });
        } else {
            const listHand: any[] = handList(list);
            handSelectList(listHand);
            setLoading(false);
        }
    }, [search, searchValue, list, open]);

    useEffect(() => {
        if (open) {
            clearTimeout(constData.openTimer);
            constData.openTimer = setTimeout(() => {
                inputFocus();
                //window.addEventListener('click', clickCom);
                window.addEventListener('keydown', keydownCom);
            });
        } else {
            setSearchValue('');
            //window.removeEventListener('click', clickCom);
            window.removeEventListener('keydown', keydownCom);
        }
        return () => {
            clearTimeout(constData.openTimer);
            //window.removeEventListener('click', clickCom);
            window.removeEventListener('keydown', keydownCom);
        };
    }, [open]);

    // 是否计算搜索框长度
    useEffect(() => {
        if (disabled === true) return;
        if (multiple && searchModel === 'outside') handInputLength(searchValue);
    }, [searchValue, multiple, disabled, searchModel, input]);

    /**
     * 多选 不换行 计算
     * @param index 数组下标
     */
    const handMultiline = (index?: number) => {
        if (index === null || index === 0) return;
        if (index === undefined) index = constData.valueCom.length;
        const boxDom: any = document.querySelector(`.${classOne} > .select-content > .check-select-content`);
        if (!boxDom) return;
        if (boxDom.scrollHeight > boxDom.clientHeight) {
            const num: number = Number(index) - 1;
            // 超出
            setMorePos(num);
            handMultiline(num);
        } else {
            // 一行
            if (constData.valueCom.length <= index!) handleCloseMore();
        }
    };

    // 多选 不换行
    const changeSize = () => {
        if (constData.valueCom.length === 0) return setMorePos(null);
        clearTimeout(constData.timer);
        constData.timer = setTimeout(() => {
            setMorePos(constData.valueCom.length);
            handMultiline();
        }, 50);
    };

    /**
     * 处理下拉内容
     * @param listData 数据源
     * @param customSearch 是否自定义搜索
     * */
    const handSelectList = (listData: any[], customSearch?: boolean) => {
        const arr: any[] = [];
        const listDeep: any = [...listData];
        for (let i = 0, l = listDeep.length; i < l; i++) {
            const item: any = listDeep[i];
            if (item[childrenName] && item[childrenName].length > 0) {
                const childArr: any = item[childrenName];
                const handChildArr: any[] = [];
                for (let j = 0, k = childArr.length; j < k; j++) {
                    const childItem: any = childArr[j];
                    if (customSearch) {
                        handChildArr.push(childItem);
                    } else {
                        const bol: boolean = handShowItem(childItem);
                        if (bol) handChildArr.push(childItem);
                    }
                }
                // 存在二级
                if (handChildArr.length > 0) {
                    item[childrenName] = handChildArr;
                    arr.push(item);
                }
            } else {
                if (customSearch) {
                    arr.push(item);
                } else {
                    const bol: boolean = handShowItem(item);
                    if (bol) arr.push(item);
                }
            }
        }
        setListCom(arr);
        setLoading(false);
        setEmptyBol(arr.length === 0);
    };

    // 输入框的到焦点
    const inputFocus = () => {
        const inputDom: any = textDom && textDom.current;
        if (constData.searchModel === 'inside') return;
        inputDom && inputDom.focus({preventScroll: true});
    };

    /**
     * 查找元素
     * @param el 当前元素
     * @param selector 查找元素class
     */
    const closest = (el: any, selector: any) => {
        const matchesSelector = el.matches || el.webkitMatchesSelector || el.mozMatchesSelector || el.msMatchesSelector;
        while (el) {
            if (matchesSelector.call(el, selector)) {
                break;
            }
            el = el.parentElement;
        }
        return el;
    };

    /**
     * 全局点击判断是否需要关闭
     * @param e 当前点击元素
     */
    const clickCom = (e: any) => {
        const bol: any = closest(e.target, `.${classOneSelect}`); // 是否存在下拉当中
        if (!bol) setOpen(false);
    };

    /**
     * 判断是否显示
     * @param item 详细信息
     * @return boolean
     */
    const handShowItem = (item: any): boolean => {
        let bol: boolean = true;
        if (searchValue.trim() === '') return bol;
        // 按显示名来
        let name: any = item[showName];
        if (name && (typeof name === 'number' || typeof name === 'string')) {
            name = name.toString();
            if (name.toLowerCase().indexOf(searchValue.trim().toLowerCase()) === -1) {
                bol = false;
            }
        } else {
            bol = false;
        }
        return bol;
    };

    // 显示下拉框
    const clickSelect = () => {
        if (disabled === true) return;
        setOpen(true);
    };

    // 关闭下拉框
    const handleClose = () => {
        setOpen(false);
    };

    /**
     * 点击显示更多
     * @param e 点击元素
     */
    const clickMore = (e: any) => {
        setOpenMore(true);
        setOpen(false);
        e.stopPropagation();
    };

    // 关闭显示更多
    const handleCloseMore = () => {
        if (constData.openMore) setOpenMore(false);
    };

    /**
     * 点击选项
     * @param item 当前选项信息
     * @param enter 是否回车
     * @param e 元素
     */
    const clickItem = (item: any, enter?: boolean) => (e: any) => {
        const val: any = item[showValue];
        if (typeof disabled === 'object' && disabled.indexOf(val) !== -1) return;
        if (multiple) {
            // 多选
            const index: number = constData.valueCom.indexOf(val);
            if (index !== -1) {
                // 存在 去除
                constData.valueCom.splice(index, 1);
            } else {
                constData.valueCom.push(val);
            }
            if (props.value === undefined) setValueCom([...constData.valueCom]);
            onChange && onChange([...constData.valueCom], e);
            if (enter) onEnter && onEnter([...constData.valueCom]);
            inputFocus();
        } else {
            // 单选
            if (props.value === undefined) setValueCom([val]);
            onChange && onChange(val, e);
            if (enter) onEnter && onEnter(val);
            handleClose();
            setSearchValue('');
        }
    };

    /**
     * 多选删除index
     * @param item 当前选项信息
     * @param val 值
     * @param e 元素
     */
    const delItem = (item: any, val: any) => (e: any) => {
        if (!item)
            item = {
                [showValue]: val
            };
        clickItem(item)(e);
        e.stopPropagation();
    };

    // 处理下拉框class
    const handClass = (): string => {
        let str: string = `${$prefixCls}-select`;
        if (multiple && !overLineCom) str += ` ${classOne}`; // 多选 超出不换行
        if (className) str += ` ${className}`;
        if (size) str += ` ${$prefixCls}-select-${size}`;
        if (error) str += ` ${$prefixCls}-select-error`;
        if (disabled === true) str += ` ${$prefixCls}-select-disabled`;
        if (open) str += ` ${$prefixCls}-select-open`;
        if (multiple) str += ` ${$prefixCls}-select-multiple`;
        if (overLineCom) str += ` ${$prefixCls}-select-over-line`; // 可输入,换行
        if (showSelect) str += ` ${$prefixCls}-select-show-select`;
        if (valueCom.length > 0) str += ` ${$prefixCls}-select-value`;
        if (allowClear) str += ` ${$prefixCls}-select-allow-clear`;
        return str;
    };

    // 处理下拉弹框class
    const handleClassPopover = (): string => {
        let str: string = `${$prefixCls}-select-popover ${$prefixCls}-scrollbar-small`;
        if (size) str += ` ${$prefixCls}-select-popover-${size}`;
        if (multiple) {
            str += ` ${$prefixCls}-select-popover-multiple`;
        } else {
            str += ` ${$prefixCls}-select-popover-radio`;
        }
        if (selectPopoverClassName) str += ` ${selectPopoverClassName}`;
        if (!showSelect) str += ` ${$prefixCls}-select-popover-hide`;
        return str;
    };

    // 处理下拉框更多class
    const handleClassMorePopover = (): string => {
        let str: string = `${$prefixCls}-select-more-popover ${$prefixCls}-scrollbar-small`;
        if (size) str += ` ${$prefixCls}-select-more-popover-${size}`;
        if (morePopoverClassName) str += ` ${morePopoverClassName}`;
        return str;
    };

    /**
     * 改变搜索输入框
     * @param e 搜索框元素
     */
    const changeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
        searchInputProps && searchInputProps.onChange && searchInputProps.onChange(e);
    };

    /**
     * 回车搜索输入框
     * @param e 搜索框元素
     */
    const onKeyDownSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.keyCode === 13) {
            onEnterInput && onEnterInput(searchValue);
            const selectDom: any = document.querySelector(`.${classOneSelect} .select-popover-list`);
            if (selectDom) {
                const hoverDom: any = selectDom.querySelector('.select-popover-list-item-hover');
                const keydownDom: any = selectDom.querySelector('.select-popover-list-item-keydown');
                const operateDom: any = keydownDom || hoverDom;
                if (operateDom) return;
            }
            if (props.input && searchValue.trim() !== '') {
                let arr: any = '';
                if (multiple) {
                    arr = [...valueCom, searchValue];
                } else {
                    arr = searchValue;
                }
                if (props.value === undefined) setValueCom(arr);
                onChange && onChange(arr, e);
                setSearchValue('');
            }
        }
        searchInputProps && searchInputProps.onKeyDown && searchInputProps.onKeyDown(e);
    };

    /**
     * 失去焦点搜索框
     * @param event 搜索框元素
     */
    const onBlurSearch = (event: React.FocusEvent<HTMLInputElement>) => {
        if (props.input && blurChangeValueBol && searchValue.trim() !== '') {
            let arr: any = '';
            if (multiple) {
                arr = [...valueCom, searchValue];
            } else {
                arr = searchValue;
            }
            if (props.value === undefined) setValueCom(arr);
            onChange && onChange(arr, event);
            setSearchValue('');
        }
        constData.inputOpen = false;
        searchInputProps && searchInputProps.onBlur?.(event)
    }

    /**
     * 多选框设置input框长度
     * @param text 文本
     */
    const handInputLength = (text: string) => {
        const inputDom: any = textDom && textDom.current;
        if (!inputDom) return null;
        const style: any = window.getComputedStyle(inputDom);
        const fontFamily: string = style.fontFamily;
        const fontSize: string = style.fontSize;
        const results: any = textSize(fontSize, fontFamily, text);
        let width = results.width;
        if (width < 10) width = 10;
        inputDom.style.width = `${width}px`;
    };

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
    const handKeydown = (config: { selectDom: any; keyCode: number; currentKeydownDom: any }) => {
        const {selectDom, keyCode, currentKeydownDom} = config;
        let brotherDom: any = null;
        let type: string = 'nextSibling';
        let classSelectStr: string = '.select-popover-list > div';
        let classGroupStr: string = '.select-popover-list-item';
        if (keyCode === 38) {
            // 上
            type = 'previousSibling';
            classSelectStr = '.select-popover-list > div:last-child';
            classGroupStr = '.select-popover-list-item:last-child';
        }
        if (!currentKeydownDom) {
            brotherDom = selectDom.querySelector(classSelectStr); // 初始节点
        } else {
            brotherDom = currentKeydownDom[type];
            if (brotherDom) {
                if (brotherDom.className.indexOf('select-popover-list-group-label') !== -1) {
                    // 存在标题元素
                    brotherDom = currentKeydownDom.parentNode; // 组元素
                    brotherDom = brotherDom[type]; // 组元素兄弟节点
                    if (!brotherDom) brotherDom = selectDom.querySelector(classSelectStr);
                }
            } else {
                const parentNode: any = currentKeydownDom.parentNode;
                if (
                    parentNode &&
                    parentNode.className &&
                    parentNode.className.indexOf('select-popover-list-group') !== -1
                ) {
                    // 组元素最后元素, 设置父级兄弟节点, 没有父级,设置最后或者第一节点
                    brotherDom = currentKeydownDom.parentNode; // 组元素
                    brotherDom = brotherDom[type]; // 组元素兄弟节点
                    if (!brotherDom) brotherDom = selectDom.querySelector(classSelectStr);
                } else {
                    // 不存在兄弟节点,设置最后一个或第一个
                    brotherDom = selectDom.querySelector(classSelectStr);
                }
            }
        }
        if (brotherDom) {
            // 兄弟是组列表
            if (brotherDom.className.indexOf('select-popover-list-group') !== -1) {
                const currentDom: any = brotherDom.querySelector(classGroupStr);
                if (currentDom) {
                    currentDom.classList.add('select-popover-list-item-keydown');
                    domClientTop(currentDom, selectDom);
                }
            } else {
                brotherDom.classList.add('select-popover-list-item-keydown');
                domClientTop(brotherDom, selectDom);
            }
        }
    };

    /**
     * 设置当前上下选中的元素是否在当前可见页面里面
     * @param currentDom 当前元素
     * @param selectDom 可见页面
     */
    const domClientTop = (currentDom: any, selectDom: any) => {
        clearTimeout(constData.scrollTimer);
        const clientHeight: number = selectDom.clientHeight; // 可见区域的高度
        const top: number = currentDom.offsetTop + currentDom.clientHeight;
        const difference: number = top - clientHeight;
        constData.scroll = true;
        if (difference > 0) {
            selectDom.scrollTop = difference;
        } else {
            selectDom.scrollTop = 0;
        }
        // 防止滚动触发hover效果
        constData.scrollTimer = setTimeout(() => {
            constData.scroll = false;
        }, 100);
    };

    /**
     * 键盘事件
     * @param e 键盘信息
     */
    const keydownCom = (e: any) => {
        const selectDom: any = document.querySelector(`.${classOneSelect} .select-popover-list`);
        if (!selectDom) return;
        const selectItemDom: any = selectDom.querySelector('.select-popover-list-item-select');
        const hoverDom: any = selectDom.querySelector('.select-popover-list-item-hover');
        const keydownDom: any = selectDom.querySelector('.select-popover-list-item-keydown');
        let currentKeydownDom: any = selectItemDom; // 选中,hover,keydown元素
        if (hoverDom) currentKeydownDom = hoverDom;
        // 回车
        if (e.keyCode === 13) {
            const operateDom: any = keydownDom || hoverDom;
            if (operateDom) {
                const val: any = operateDom.dataset.val;
                clickItem(listJson[val], true)({target: keydownDom});
            } else {
                onEnter && onEnter(value);
            }
        }
        if (keydownDom) {
            currentKeydownDom = keydownDom;
            keydownDom.classList.remove('select-popover-list-item-keydown');
        }
        // 下
        if (e.keyCode === 40) {
            handKeydown({
                selectDom,
                keyCode: e.keyCode,
                currentKeydownDom
            });
        }
        // 上
        if (e.keyCode === 38) {
            handKeydown({
                selectDom,
                keyCode: e.keyCode,
                currentKeydownDom
            });
        }
    };

    /**
     * 鼠标移入
     * @param e 移入元素
     */
    const mouseEnter = (e: any) => {
        if (constData.scroll) return;
        const target: any = closest(e.target, '.select-popover-list-item');
        if (!target) return;
        target.classList.add('select-popover-list-item-hover');
        // 鼠标移入清除所有keydown
        const selectDom: any = document.querySelector(`.${classOneSelect}`);
        const keydownDom: any = selectDom.querySelector('.select-popover-list-item-keydown');
        if (keydownDom) keydownDom.classList.remove('select-popover-list-item-keydown');
    };

    /**
     * 鼠标移出
     * @param e 移出元素
     */
    const mouseLeave = (e: any) => {
        const target: any = closest(e.target, '.select-popover-list-item');
        if (!target) return;
        target.classList.remove('select-popover-list-item-hover');
    };

    // 外标题memo
    const OutLabelMemo = useMemo(() => {
        const bol: boolean = Boolean(label || required || labelSign);
        const handLabelClass = () => {
            let str = 'select-label';
            if (labelTooltip && labelTooltip.className) {
                str += ` ${labelTooltip.className}`;
            }
            return str;
        };
        return (
            <>
                {labelMode === 'outside' && bol && (
                    <Label
                        label={label}
                        required={required}
                        labelSign={labelSign}
                        {...labelTooltip}
                        className={handLabelClass()}
                    />
                )}
            </>
        );
    }, [labelMode, label, labelSign, required, labelTooltip]);

    // 内标题memo
    const InsideMemo = useMemo(() => {
        const handInsideContent = () => {
            if (labelMode === 'outside') return placeholder;
            return (
                <>
                    {label || placeholder}
                    {required && <span className="select-required">*</span>}
                    {labelSign && <span>{labelSign}</span>}
                </>
            );
        };
        return <>{!showText && <span className="select-label-placeholder">{handInsideContent()}</span>}</>;
    }, [showText, labelMode, placeholder, label, labelSign, required]);

    /**
     * 处理搜索框
     * */
    const handInput = (type: 'radio' | 'check') => {
        if (disabled === true) return null;
        const str: string = `${type}-search-outside`;
        if (searchModel === 'outside') {
            return (
                <input
                    {...searchInputProps}
                    onClick={(event: any) => {
                        constData.inputOpen = true;
                        searchInputProps && searchInputProps.onClick?.(event)
                    }}
                    onBlur={onBlurSearch}
                    className={str}
                    value={searchValue}
                    onChange={changeSearch}
                    onKeyDown={onKeyDownSearch}
                    ref={textDom}
                />
            );
        }
        return null;
    };

    // 单选内容
    const RadioMemo = useMemo(() => {
        const handContent = () => {
            // 有搜索值且(输入框在内容里面或者有输入赋值)
            if (searchValue !== '' && (searchModel === 'outside' || input)) return null;
            const val: any = (listJson[valueCom[0]] && listJson[valueCom[0]][showName]) || valueCom[0];
            const renderContentVal = renderContent && renderContent(listJson[valueCom[0]], false);
            if (overLineCom) return renderContentVal || val;
            return <AutoTips placement={'top-start'}>{renderContentVal || val}</AutoTips>;
        };

        return (
            <>
                {!multiple && (
                    <>
                        <div className="radio-select-content">{handContent()}</div>
                        {/* 搜索框 */}
                        {handInput('radio')}
                    </>
                )}
            </>
        );
    }, [
        multiple,
        showText,
        overLineCom,
        listJson,
        valueCom,
        showName,
        search,
        searchModel,
        searchValue,
        disabled,
        input,
        searchInputProps,
        renderContent,
        blurChangeValueBol
    ]);

    // 多选内容
    const CheckMemo = useMemo(() => {
        const handContent = (index: number) => {
            const val: any = (listJson[valueCom[index]] && listJson[valueCom[index]][showName]) || valueCom[index];
            const renderContentVal = renderContent && renderContent(listJson[valueCom[index]], false);
            return renderContentVal || val;
        };

        return (
            <>
                {multiple && (
                    <div className="check-select-content">
                        {valueCom &&
                            valueCom.map((item: any, index: number) => {
                                if (morePos !== null && morePos <= index) return null;
                                let isClose: boolean = true;
                                if (
                                    disabled === true ||
                                    (typeof disabled === 'object' && disabled.indexOf(valueCom[index]) !== -1)
                                ) {
                                    isClose = false; // 禁用不显示×
                                }
                                let str: string = 'check-select-content-item check-select-content-item-select';
                                if (!isClose) str += ' check-select-content-item-noclose';
                                return (
                                    <div
                                        className={str}
                                        key={index}
                                    >
                                        <span>
                                            <AutoTips placement={'top-start'}>{handContent(index)}</AutoTips>
                                        </span>
                                        {isClose && (
                                            <CloseIcon onClick={delItem(listJson[valueCom[index]], valueCom[index])} />
                                        )}
                                    </div>
                                );
                            })}
                        {(() => {
                            if (morePos !== null && valueCom.length > morePos) {
                                return (
                                    <div
                                        className="check-select-content-item check-select-content-item-more"
                                        onClick={clickMore}
                                    >
                                        <span>+{valueCom.length - morePos}</span>
                                    </div>
                                );
                            }
                        })()}
                        {/* 搜索框 */}
                        {handInput('check')}
                    </div>
                )}
            </>
        );
    }, [
        multiple,
        showText,
        valueCom,
        morePos,
        listJson,
        disabled,
        onChange,
        searchValue,
        search,
        searchModel,
        input,
        searchInputProps,
        renderContent,
        blurChangeValueBol
    ]);

    const clickClean = (e: any) => {
        e.stopPropagation();
        let val: any = '';
        const valCom: any = [];
        if (multiple) {
            val = [];
            // 判断多选的时候,有部分数据被禁用,禁用的数据不可删除
            if (disabled instanceof Array) {
                for (let i = 0, l = valueCom.length; i < l; i++) {
                    const valueComItem = valueCom[i];
                    if (disabled.indexOf(valueComItem) !== -1) {
                        val.push(valueComItem);
                        valCom.push(valueComItem);
                    }
                }
            }
        }
        if (props.value === undefined) {
            setValueCom(valCom);
        }
        onChange && onChange(val, e);
        setOpen(false);
        onClear && onClear();
    };

    // 清空内容
    const clearRender = () => {
        if (valueCom.length > 0 && disabled !== true && allowClear) {
            return (
                <span
                    className="clean-up-icon"
                    onClick={clickClean}
                >
                    <CloseCircleF />
                </span>
            );
        }
    };

    const morePopoverContent = () => {
        const handContent = (index: number) => {
            const val: any = (listJson[valueCom[index]] && listJson[valueCom[index]][showName]) || valueCom[index];
            const renderContentVal = renderContent && renderContent(listJson[valueCom[index]], 'more');
            return renderContentVal || val;
        };
        return (
            <div className="select-more">
                <div className="select-more-title">
                    {/* 已选中 */}
                    <span>{intl({id: 'more'})}</span>
                    {/*<span>({valueCom.length - Number(morePos)})</span>*/}
                </div>
                <div className="select-more-content">
                    {valueCom &&
                        valueCom.map((item: any, index: number) => {
                            if (morePos !== null && morePos > index) return null;
                            let isClose: boolean = true;
                            if (
                                disabled === true ||
                                (typeof disabled === 'object' && disabled.indexOf(valueCom[index]) !== -1)
                            ) {
                                isClose = false; // 禁用不显示×
                            }
                            return (
                                <div
                                    className="select-more-content-item"
                                    key={index}
                                >
                                    <span>
                                        <AutoTips placement={'top-start'}>{handContent(index)}</AutoTips>
                                    </span>
                                    {isClose && (
                                        <CloseIcon onClick={delItem(listJson[valueCom[index]], valueCom[index])} />
                                    )}
                                </div>
                            );
                        })}
                </div>
            </div>
        );
    };

    // 主体内容
    const ContentMemo = useMemo(() => {
        return (
            <Popover
                placement="bottom-end"
                visible={openMore}
                content={morePopoverContent()}
                onVisibleChange={handleCloseMore}
                overlayClassName={handleClassMorePopover()}
            >
                <div
                    className="select-content"
                    onClick={clickSelect}
                    ref={posDom}
                >
                    {/* 内标题 */}
                    {InsideMemo}
                    {/* 图标 */}
                    <span className="select-svg">
                        <Down />
                        {clearRender()}
                    </span>
                    {/* 单选 */}
                    {RadioMemo}
                    {/* 多选 */}
                    {CheckMemo}
                </div>
            </Popover>
        );
    }, [
        posDom,
        showText,
        labelMode,
        placeholder,
        label,
        labelSign,
        required,
        overLineCom,
        listJson,
        valueCom,
        showName,
        multiple,
        morePos,
        disabled,
        onChange,
        searchValue,
        searchModel,
        input,
        showSelect,
        searchInputProps,
        allowClear,
        onClear,
        openMore,
        renderContent,
        blurChangeValueBol
    ]);

    // 下拉框popover 列表
    const SelectPopoverListMemo = useMemo(() => {
        const handClass = () => {
            let str: string = 'select-popover-list';
            if (loading) str += ' select-popover-list-loading';
            return str;
        };

        const handContent = (item: any) => {
            const val = item[showName] || item[showValue];
            const renderContentVal = renderContent && renderContent(item, true);
            return (
                <>
                    <span className="select-popover-list-item-label">
                        <AutoTips placement={'top-start'}>{renderContentVal || val}</AutoTips>
                    </span>
                    {multiple && selectCheckIcon && (
                        <span className="select-popover-list-item-svg">
                            <Check />
                        </span>
                    )}
                </>
            );
        };

        return (
            <div
                className={handClass()}
                style={{outline: '1px  solid transparent'}}
            >
                {listCom && listCom.length > 0 ? (
                    <>
                        {listCom.map((item: any, index: number) => {
                            if (item[childrenName] && item[childrenName].length > 0) {
                                const childrenList: any[] = item[childrenName];
                                return (
                                    <div
                                        className="select-popover-list-group"
                                        key={index}
                                    >
                                        <span className="select-popover-list-group-label">
                                            {item[showName] || item[showValue]}
                                        </span>
                                        {childrenList.map((childItem: any, childIndex: number) => {
                                            const val: any = childItem[showValue];
                                            let classStrItem: any = 'select-popover-list-item';
                                            if (valueCom.indexOf(val) !== -1)
                                                classStrItem += ' select-popover-list-item-select'; // 选中的样式
                                            if (typeof disabled === 'object' && disabled.indexOf(val) !== -1) {
                                                // 禁用
                                                classStrItem += ' select-popover-list-item-disabled';
                                            }
                                            return (
                                                <div
                                                    onClick={clickItem(childItem)}
                                                    className={classStrItem}
                                                    onMouseEnter={mouseEnter}
                                                    onMouseLeave={mouseLeave}
                                                    data-val={val}
                                                    key={childIndex}
                                                >
                                                    {handContent(childItem)}
                                                </div>
                                            );
                                        })}
                                    </div>
                                );
                            }
                            const val: any = item[showValue];
                            let classStrItem: any = 'select-popover-list-item';
                            if (valueCom.indexOf(val) !== -1) classStrItem += ' select-popover-list-item-select'; // 选中的样式
                            if (typeof disabled === 'object' && disabled.indexOf(val) !== -1) {
                                // 禁用
                                classStrItem += ' select-popover-list-item-disabled';
                            }
                            return (
                                <div
                                    onClick={clickItem(item)}
                                    className={classStrItem}
                                    onMouseEnter={mouseEnter}
                                    onMouseLeave={mouseLeave}
                                    data-val={val}
                                    key={index}
                                >
                                    {handContent(item)}
                                </div>
                            );
                        })}
                    </>
                ) : (
                    !loading &&
                    emptyBol && (
                        <div className="select-nodata">
                            <Empty
                                {...emptyProps}
                                size={emptyProps?.size || 'small'}
                            />
                        </div>
                    )
                )}
                {loading && <Loading />}
            </div>
        );
    }, [
        listCom,
        showName,
        showValue,
        valueCom,
        onChange,
        multiple,
        loading,
        language,
        locale,
        emptyProps,
        emptyBol,
        renderContent,
        selectCheckIcon
    ]);

    // 下拉框popover memo
    const SelectPopoverMemo = useMemo(() => {
        if (!showSelect) return '';

        const handSelectPopoverMemoClass = (): string => {
            let classStr: string = `select-popover-content ${classOneSelect}`;
            if (search && searchModel === 'inside') classStr += ' select-popover-content-search';
            return classStr;
        };

        return (
            <div
                style={{width: `${posDom && posDom.current ? posDom.current.offsetWidth : 0}px`}}
                className={handSelectPopoverMemoClass()}
            >
                {/* 搜索 */}
                {search && searchModel === 'inside' && (
                    <div className="select-popover-search">
                        <input
                            {...searchInputProps}
                            placeholder={searchPlaceholder || intl({id: 'searchPlaceholder'})}
                            value={searchValue}
                            onChange={changeSearch}
                            onKeyDown={onKeyDownSearch}
                            ref={textDom}
                        />
                        <Search />
                    </div>
                )}
                {/* 内容 */}
                {SelectPopoverListMemo}
            </div>
        );
    }, [
        open,
        posDom,
        listCom,
        childrenName,
        showValue,
        showName,
        valueCom,
        searchValue,
        search,
        classOneSelect,
        searchModel,
        multiple,
        searchPlaceholder,
        showSelect,
        loading,
        searchInputProps,
        language,
        locale,
        emptyProps,
        emptyBol,
        renderContent,
        selectCheckIcon
    ]);

    /** 处理下拉内容 */
    const handDropdown = () => {
        return (
            <Dropdown
                visible={open}
                placement={'bottomLeft'}
                trigger={['click']}
                overlay={<>{SelectPopoverMemo}</>}
                overlayClassName={handleClassPopover()}
                getPopupContainer={getPopupContainer}
                onVisibleChange={(bol: boolean) => {
                    if (!bol) {
                        clearTimeout(constData.dropDownTimer);
                        constData.dropDownTimer = setTimeout(() => {
                            if (constData.inputOpen) return;
                            setOpen(false);
                        }, 0)
                    }
                }}
            >
                {disabledTooltip ? (
                    <Tooltip
                        disabled={true}
                        {...disabledTooltip}
                    >
                        {ContentMemo}
                    </Tooltip>
                ) : (
                    ContentMemo
                )}
            </Dropdown>
        );
    };

    return (
        <div
            className={handClass()}
            style={style}
        >
            {/* 外标题 */}
            {OutLabelMemo}
            {/* 内容 */}
            {handDropdown()}
            {/* 错误提示 */}
            <HelperText
                className="select-error-text"
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default Select;
