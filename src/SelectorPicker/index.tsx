/**
 * @author linhd
 * @date 2022/8/3 3:50 PM
 * @description 选择器选择
 */
import React, {useState, useRef, Fragment, ReactNode} from 'react';
import clsx from 'clsx';
import HelperText, {HelperTextDetailProps} from "../HelperText";
import Label, {LabelTooltipProps} from "../Label";
import Dropdown from "../Dropdown";
import Selector, {handFieldConfig} from "../Selector";
import AutoTips from '../AutoTips';
import {SelectorFieldConfigProps, SelectorProps} from "../Selector/interface";
import CloseCircle from "@para-ui/icons/CloseCircle";
import Down from "@para-ui/icons/Down";
import CloseIcon from "@para-ui/icons/Close";
import {$prefixCls} from "../GlobalContext/constant";
import './index.scss';

//下拉选择器属性
export interface SelectorPickerProps extends HelperTextDetailProps {
    /** className */
    className?: string;
    /** label */
    label?: React.ReactNode;
    /** label 提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 是否必填 */
    required?: boolean;
    /** 尺寸 */
    size?: 'large' | 'medium' | 'small';
    /** 是否禁用 */
    disabled?: boolean;
    /** style */
    style?: React.CSSProperties
    /** placeholder */
    placeholder?: string;
    /** 是否多选 */
    multiple?: boolean;
    /*** 最大tag显示数 */
    maxCount?: number;
    /** 支持清除 */
    allowClear?: boolean;
    /** 值 */
    value?: Record<string, any>[] | Record<string, any>;
    /** 默认值 不受控 */
    defaultValue?: Record<string, any>[] | Record<string, any>;
    /** 自定义tag内容 */
    tagRender?: (item: any) => ReactNode;
    /** 清除回调 */
    onClear?: () => void;
    /** 改变事件 val绑定值, node处理过的数据 rowData原始数据 */
    onChange?: (val: Record<string, any>[] | Record<string, any> | null, node: Record<string, any>, rowData: Record<string, any>) => void;
    /** 选择器属性 */
    selectorProps?: Omit<SelectorProps, 'layout' | 'disabled' | 'value' | 'defaultValue' | 'disabled' | 'onChange' | 'selectMode'>;
    /** 浮层渲染容器 */
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
}

//下拉选择器
const SelectorPicker: React.FC<SelectorPickerProps> = (props) => {
    const {
        className,
        label,
        value,
        defaultValue,
        required = false,
        labelTooltip,
        error = false,
        hideErrorDom,
        helperText,
        size = 'medium',
        disabled = false,
        style,
        placeholder = '请选择',
        multiple = false,
        maxCount,
        allowClear = false,
        selectorProps,
        onChange,
        onClear,
        tagRender,
        getPopupContainer
    } = props;
    const fieldConfigHand: SelectorFieldConfigProps = handFieldConfig(props.selectorProps?.fieldConfig, props.selectorProps?.rowKey || 'key'); // 字段配置,对应数据字段
    const selectorFieldConfigHand: SelectorFieldConfigProps = {...fieldConfigHand, ...props.selectorProps?.backDataFieldConfig}; // 选中值字段配置,对应数据字段
    const [valueCom, setValueCom] = useState<Record<string, any>[] | Record<string, any>>(!defaultValue ? [] : defaultValue);
    const [open, setOpen] = useState<boolean>(false); // 显示下拉
    const posDom = useRef<any>(null);
    const prefixCls = $prefixCls + '-selector-picker';

    /** 改变事件 val绑定值, node处理过的数据 rowData原始数据 */
    const onChangeCom = (val: Record<string, any>[] | Record<string, any> | null, node: Record<string, any>, rowData: Record<string, any>) => {
        onChange && onChange(val, node, rowData);
        if (!multiple) setOpen(false);
        if (value === undefined) {
            setValueCom(!val ? [] : val);
        }
    }

    /** 处理value,defaultValue */
    const handValue = () => {
        if (value !== undefined) return value;
        return valueCom;
    }

    /** 处理组件绑定的值 */
    const handComVal = () => {
        const val = handValue();
        let handVal: Record<string, any>[] = !val ? [] : [val];
        if (val instanceof Array) {
            handVal = [...val];
        }
        return handVal;
    }

    //打开浮层
    const openSelector = () => {
        setOpen(true);
    };

    //生成cls
    const makeCls = () => {
        const list = handComVal();
        return clsx(prefixCls,
            className,
            {
                [`${prefixCls}-focused`]: open,
                [`${prefixCls}-disabled`]: disabled,
                [`${prefixCls}-error`]: error,
                [`${prefixCls}-clear`]: allowClear && list.length,
                [`${prefixCls}-${size}`]: size !== 'medium',
            }
        );
    };

    //渲染label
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
        return null;
    };

    //删除当前选中项
    const handleTagRemove = (opt: Record<string, any>, index: number, e: React.MouseEvent) => {
        e.stopPropagation();
        const list = handComVal();
        list.splice(index, 1);
        onChangeCom([...list], {}, {});
    };

    //全部清空
    const handleAllClear = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpen(false);
        onClear?.();
        onChangeCom(multiple ? [] : {}, {}, {});
    };

    /** 处理tag标签 */
    const handTagDom = (item: Record<string, any>, index: number) => {
        const labelStr: string = selectorFieldConfigHand.mainTitle || '';
        const valKey: string = selectorFieldConfigHand.key || '';
        const val = item[labelStr] || item[valKey];
        const renderVal = tagRender && tagRender(item);
        return (
            <div className={`selector-picker-overflow-item`}>
                <span className={`selector-picker-item`}>
                    <span className={`selector-picker-item-content`}>
                        <AutoTips>{renderVal || val}</AutoTips>
                    </span>
                    <span className={`selector-picker-item-remove`}
                        onClick={(e: React.MouseEvent) => handleTagRemove?.(item, index, e)}>
                        <CloseIcon />
                    </span>
                </span>
            </div>
        )
    }

    //tag memo
    const tagMemo = () => {
        const list = handComVal();
        if (!list.length) return;
        if (!multiple) { //单选
            const labelStr: string = selectorFieldConfigHand.mainTitle || '';
            const valKey: string = selectorFieldConfigHand.key || '';
            const val = list[0]?.[labelStr] || list[0]?.[valKey];
            const renderVal = tagRender && tagRender(list[0]);
            return <span className={`selector-picker-single-content`}>{renderVal || val}</span>;
        }
        let realShowList: Record<string, any>[] = [...list]; //实际
        let overList: Record<string, any>[] = []; //超出显示
        if (maxCount) {
            if (list.length > maxCount) {
                overList = list.slice(maxCount);
                realShowList = list.slice(0, maxCount);
            }
        }
        //超出部分
        const renderOverTag = (
            overList?.length ? <div className={`selector-picker-overflow-item`}>
                        <span className={`selector-picker-item`}>
                            <span className={`selector-picker-item-content`}>
                                {`+${overList?.length}`}
                            </span>
                        </span>
            </div> : null
        );
        return (
            <>
                {
                    realShowList.map((item: Record<string, any>, idx: number) => {
                        return (
                            <Fragment key={idx}>
                                {handTagDom(item, idx)}
                            </Fragment>
                        );
                    })
                }
                {renderOverTag}
            </>
        );
    };

    /** dropdown 下拉浮层 */
    const renderOverlay = () => {
        const handSelectorProps = (): SelectorProps => {
            const obj: SelectorProps = {
                layout: 'list',
                disabled,
                selectMode: multiple ? 'check' : 'radio',
                value: handValue(),
                defaultValue,
                onChange: onChangeCom,
                ...selectorProps
            }
            return obj;
        }
        return (
            <div
                className={'selector-picker-dropdown-content'}
                style={{width: (posDom && posDom.current ? posDom.current.offsetWidth : 0) + 'px'}}
            >
                <Selector
                    {...handSelectorProps()}
                />
            </div>
        );
    };

    //dropdown anchor
    const renderAnchor = () => {
        const list = handComVal();
        const overflowCls = clsx(`selector-picker-overflow`, !multiple && `selector-picker-overflow-single`);
        //清除图标
        const clearBtn = allowClear && list.length ? (
            <span className={`selector-picker-clear`} onClick={handleAllClear}>
                <CloseCircle />
                </span>
        ) : null;

        return (
            <div className={`selector-picker-wrapper`} onClick={openSelector}>
                <div className={overflowCls}>
                    {tagMemo()}
                </div>
                <span className={`selector-picker-arrow`}><Down /></span>
                {clearBtn}
                {
                    !list.length && <span className={`selector-picker-placeholder`}>{placeholder}</span>
                }
            </div>
        );
    };

    return (
        <div className={makeCls()} style={style} ref={posDom}>
            {renderLabel()}
            <Dropdown
                visible={open}
                destroyPopupOnHide={true}
                overlay={renderOverlay()}
                placement={'bottomLeft'}
                trigger={['click']}
                onVisibleChange={(vis: boolean) => setOpen(vis)}
                overlayClassName={$prefixCls + '-selector-picker-dropdown'}
                getPopupContainer={getPopupContainer}
            >
                {renderAnchor()}
            </Dropdown>
            <HelperText error={error} helperText={helperText} hideErrorDom={hideErrorDom} />
        </div>
    );
};

export default SelectorPicker;
