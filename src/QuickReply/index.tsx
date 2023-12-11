/**
 * @author linhd
 * @date 2023/11/27 13:52
 * @description 快捷回复
 */
import React, {FunctionComponent} from 'react';
import clxs from 'clsx';
import {$prefixCls} from '../GlobalContext/constant';
import QuickReplyCode from "./QuickReplyCode";
import Button from '../Button';
import TextField from '../TextField';
import Popover from '../Popover';
import Message from "@para-ui/icons/Message";
import Set from "@para-ui/icons/Set";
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
    /** 显示值key, 默认label */
    labelKey?: string;
    /** 每行值的key,默认label */
    valueKey?: string;
    /** 列表选项 */
    list?: QuickReplyCodeListProps[];
    /** 添加 */
    add?: boolean;
    /** 输入框长度限制 */
    limitLength?: number;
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
    /** 行唯一key,默认id */
    rowKey?: string;
    /** 显示值key, 默认label */
    labelKey?: string;
    /** 每行值的key,默认label */
    valueKey?: string;
    /** 列表选项 */
    list?: QuickReplyCodeListProps[];
    /** 值, 可控 */
    value?: string;
    /** 默认值 不受控 */
    defaultValue?: string;
    /** 选择器参数 */
    quickReplyCodeProps?: QuickReplyCodeProps;
    /** 快捷回复按钮 */
    renderQuickReplyBtn?: React.ReactNode;
    /** 改变值 */
    onChange?: (val: string) => void;
}

export const QuickReply: FunctionComponent<QuickReplyProps> = (props: QuickReplyProps) => {

    const {
        className,
        style,
        rowKey,
        labelKey,
        valueKey,
        list,
        value,
        defaultValue,
        quickReplyCodeProps,
        renderQuickReplyBtn,
        onChange
    } = props;

    // 快捷回复按钮
    const handleQuickReplyBtn = () => {
        return (
            <Popover
                content={<QuickReplyCode />}
                trigger={'click'}
            >
                <Button variant="text" startIcon={<Message />}>
                    快捷回复
                </Button>
            </Popover>
        )
    }

    const handleHeader = () => {
        return (
            <div className={'quick-reply-header'}>
                {handleQuickReplyBtn()}
                <Button.IconButton variant={"text"} className={'set'}>
                    <Set />
                </Button.IconButton>
            </div>
        )
    }

    const handleContent = () => {
        return (
            <div className={'quick-reply-content'}>
                <TextField
                    className={'input-box'}
                    multiline={true}
                    placeholder={'请输入'}
                />
            </div>
        )
    }

    return (
        <div className={clxs(`${$prefixCls}-quick-reply`)}>
            {handleHeader()}
            {handleContent()}
        </div>
    )
}

export {QuickReplyCode}

export default QuickReply;
