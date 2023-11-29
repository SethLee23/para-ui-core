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
}

export interface QuickReplyCodeProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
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
}

export interface QuickReplyProps {

}

export const QuickReply: FunctionComponent<QuickReplyProps> = (props: QuickReplyProps) => {

    const {} = props;

    return (
        <div className={clxs(`${$prefixCls}-quick-reply`)}>
            <QuickReplyCode />
        </div>
    )
}

export {QuickReplyCode}

export default QuickReply;
