/**
 * @author linhd
 * @date 2023/11/27 13:52
 * @description 快捷回复
 */
import React, {FunctionComponent} from 'react';
import clxs from 'clsx';
import {$prefixCls} from '../GlobalContext/constant';
import QuickReplyCode from "./QuickReplyCode";
import './index.scss';

export interface QuickReplyCodeListProps {
    label?: string;
    value?: string;

    [name: string]: any;
}

export interface QuickReplyCodeProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 行唯一key,默认id */
    rowKey?: string;
    /** 列表选项 */
    list?: QuickReplyCodeListProps[];
    /** 添加 */
    add?: boolean;
    /** 编辑 */
    edit?: boolean | string[];
    /** 删除 */
    del?: boolean | string[];
    /** 排序 */
    sort?: boolean;
    /** 宽度,默认440px */
    width?: number | string;
    /** 最小高度,默认200px */
    minHeight?: number | string;
    /** 最大高度,默认320px */
    maxHeight?: number | string;
    /** 改变值 */
    onChange?: (val: QuickReplyCodeListProps[]) => void;
}

export interface QuickReplyProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 选择器参数 */
    quickReplyCodeProps?: QuickReplyCodeProps;
}

export const QuickReply: FunctionComponent<QuickReplyProps> = (props: QuickReplyProps) => {

    const {
        className,
        style,
        quickReplyCodeProps
    } = props;

    return (
        <div className={clxs(`${$prefixCls}-quick-reply`)}>
            <QuickReplyCode
                {...quickReplyCodeProps}
            />
        </div>
    )
}

export {QuickReplyCode}

export default QuickReply;
