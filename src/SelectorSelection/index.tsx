/**
 * @author Hanz
 * @date 2022/8/2 3:37 PM
 * @description
 */
import React, {useMemo, useState} from 'react';
import HelperText from "../HelperText";
import Label, {LabelTooltipProps} from "../Label";
import clsx from 'clsx';
import Dropdown from "../Dropdown";
import Selector from "../Selector";
import Down from "@para-ui/icons/Down";
import CloseCircle from "@para-ui/icons/CloseCircle";
import Tag from './Tag';
import './index.scss';

//选中项
export interface SelectedOption {
    label: string;
    value: string

    [name: string]: any;
}

//选择器选中属性
interface SelectorSelectionProps {
    /** className */
    className?: string;
    /** label */
    label?: React.ReactNode;
    /** label 提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 是否必填 */
    required?: boolean;
    /** 错误状态 */
    error?: boolean;
    /** 辅助文本 */
    helperText?: React.ReactNode;
    /** 尺寸 */
    size?: 'large' | 'medium' | 'small';
    /** 是否禁用 */
    disabled?: string[] | boolean;
    /** style */
    style?: React.CSSProperties
    /** placeholder */
    placeholder?: string;
    /** 多选 */
    multiple?: boolean;
    /*** 最大tag显示数 */
    maxCount?: number;
    /** 支持清除 */
    allowClear?: boolean;
}

//选择器选中
const SelectorSelection: React.FC<SelectorSelectionProps> = (props) => {
    const {
        className,
        label,
        required = false,
        labelTooltip,
        error = false,
        helperText,
        size = 'medium',
        disabled = false,
        style,
        placeholder = '请选择',
        multiple = true,
        maxCount,
        allowClear = false
    } = props;

    const [open, setOpen] = useState<boolean>(false)
    const [selectedList, setSelectedList] = useState<SelectedOption[]>([{label: '123', value: '123'}]);
    const prefixCls = 'paraui-selector-selection';

    //打开浮层
    const openSelector = () => {
        setOpen(true);
    };
    //生成cls
    const makeCls = () => {
        return clsx(prefixCls,
            className,
            {
                [`${prefixCls}-focused`]: open,
                [`${prefixCls}-disabled`]: disabled,
                [`${prefixCls}-error`]: error,
                [`${prefixCls}-clear`]: allowClear && selectedList?.length,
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
    const handleTagRemove = (opt: SelectedOption, e: React.MouseEvent) => {
        e.stopPropagation();
    };
    //tag memo
    const tagMemo = useMemo(() => {
        if (!selectedList?.length) return;
        if (!multiple) { //单选
            return <span className={`${prefixCls}-single-content`}>{selectedList[0]?.label}</span>;
        }
        let realShowList: SelectedOption[] = [...selectedList]; //实际
        let overList: SelectedOption[] = []; //超出显示
        if (maxCount) {
            if (selectedList.length > maxCount) {
                overList = selectedList.slice(maxCount);
                realShowList = selectedList.slice(0, maxCount);
            }
        }
        //超出部分
        const renderOverTag = (
            overList?.length ? <div className={`${prefixCls}-overflow-item`}>
                        <span className={`${prefixCls}-item`}>
                            <span className={`${prefixCls}-item-content`}>
                                {`+${overList?.length}`}
                            </span>
                        </span>
            </div> : null
        );
        return (
            <>
                {
                    realShowList.map((item: SelectedOption, idx: number) => {
                        return (
                            <Tag key={idx} item={item} prefixCls={prefixCls} onTagRemove={handleTagRemove}/>
                        );
                    })
                }
                {renderOverTag}
            </>
        );
    }, [selectedList]);

    //dropdown 下拉浮层
    const renderOverlay = () => {
        return (
            <div>
                浮层
            </div>
        );
    };
    //dropdown anchor
    const renderAnchor = () => {
        const overflowCls = clsx(`${prefixCls}-overflow`, !multiple && `${prefixCls}-overflow-single`);
        //清除图标
        const clearBtn = allowClear && selectedList?.length ? (
            <span className={`${prefixCls}-clear`}>
                <CloseCircle/>
            </span>
        ) : null;

        return (
            <div className={`${prefixCls}-wrapper`} onClick={openSelector}>
                <div className={overflowCls}>
                    {tagMemo}
                </div>
                <span className={`${prefixCls}-arrow`}><Down/></span>
                {clearBtn}
                {
                    !selectedList?.length && <span className={`${prefixCls}-placeholder`}>{placeholder}</span>
                }
            </div>
        );
    };

    return (
        <div className={makeCls()} style={style}>
            {renderLabel()}
            <Dropdown overlay={renderOverlay()}
                      visible={open}
                      placement={'bottomLeft'}
                      trigger={['click']}
            >
                {renderAnchor()}
            </Dropdown>
            <HelperText error={error} helperText={helperText}/>
        </div>
    );
};

export default SelectorSelection;
