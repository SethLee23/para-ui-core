/**
 * @author linhd
 * @date 2023/11/8 10:39
 * @description 描述文本+描述列表
 */
import React, {FunctionComponent, ReactNode} from 'react';
import {LabelTooltipProps} from "../Label";
import clsx from 'clsx';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface DescriptionsListProps {
    /** 标题 */
    label?: ReactNode;
    /** 内容 */
    content?: ReactNode;
    /** 占比 */
    flex?: number;
}

export interface DescriptionsProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 布局 */
    layout?: 'horizontal' | 'vertical';
    /** 是否展示边框 */
    bordered?: boolean;
    /** 标题 */
    label?: ReactNode;
    /** 是否必填 */
    required?: boolean;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 列表配置 */
    list?: DescriptionsListProps[];
    /** 每一列默认等分数 */
    column?: number;
}

const Descriptions: FunctionComponent<DescriptionsProps> = (props: DescriptionsProps) => {
    const {
        className,
        style,
        layout,
        bordered,
        label,
        required,
        labelTooltip,
        list
    } = props;
    return (
        <div className={
            clsx(`${$prefixCls}-descriptions`)
        }>

        </div>
    )
}

export default Descriptions;
