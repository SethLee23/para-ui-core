/**
 * @author linhd
 * @date 2023/11/27 13:52
 * @description 快捷回复
 */
import React, {FunctionComponent, useState, useRef} from 'react';
import clxs from 'clsx';
import {$prefixCls} from '../GlobalContext/constant';
import QuickReplyCode from "./QuickReplyCode";
import Button from '../Button';
import TextField from '../TextField';
import Popover from '../Popover';
import Message from "@para-ui/icons/Message";
import Set from "@para-ui/icons/Set";
import useFormatMessage from "../GlobalContext/useFormatMessage";
import localeJson from "./lang";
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
    /** 提示语 */
    placeholder?: string;
    /** 添加 */
    add?: boolean;
    /** 输入框长度限制 */
    limitLength?: number;
    /** 编辑 */
    edit?: boolean;
    /** 删除 */
    del?: boolean;
    /** 排序 */
    sort?: boolean;
    /** 宽度,默认440px */
    width?: number | string;
    /** 最小高度,默认200px */
    minHeight?: number | string;
    /** 最大高度,默认320px */
    maxHeight?: number | string;
    /** 改变list */
    onChange?: (arr: QuickReplyCodeListProps[]) => void;
    /** 选择list */
    onSelect?: (item: QuickReplyCodeListProps) => void;
    /** 删除 */
    onShowDelete?: (bol: boolean) => void;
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
    /** 输入框行 */
    rows?: number;
    /** 值, 可控 */
    value?: string;
    /** 默认值 不受控 */
    defaultValue?: string;
    /** 提示语 */
    placeholder?: string;
    /** 选择器参数
     *  select -> 快捷回复
     *  setting -> 设置
     * */
    quickReplyCodeProps?: (type: 'select' | 'setting') => QuickReplyCodeProps;
    /** 快捷回复按钮 */
    renderQuickReplyBtn?: React.ReactNode;
    /** 改变list */
    onChangeList?: (arr: QuickReplyCodeListProps[]) => void;
    /** 改变值 */
    onChange?: (val: string) => void;
}

interface ConstDataProps {
    delOpen: boolean;
}

export const QuickReply: FunctionComponent<QuickReplyProps> = (props: QuickReplyProps) => {
    const {
        className,
        style,
        rowKey = 'id',
        labelKey = 'label',
        valueKey = 'label',
        placeholder,
        list,
        rows,
        value,
        defaultValue,
        quickReplyCodeProps,
        renderQuickReplyBtn,
        onChange,
        onChangeList
    } = props;
    const intl = useFormatMessage('QuickReply', localeJson);
    const [valueCom, setValueCom] = useState<string | undefined>(defaultValue);
    const [open, setOpen] = useState<boolean>(false); // 打开快捷回复
    const [openSetting, setOpenSetting] = useState<boolean>(false); // 打开快捷回复
    const constData = useRef<ConstDataProps>({
        delOpen: false
    })

    const handleValue = () => {
        if (value !== undefined) return value;
        return valueCom;
    }

    const changeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const val = event.target.value;
        if (value === undefined) setValueCom(val);
        onChange && onChange(val);
    }

    const onSelect = (item: QuickReplyCodeListProps) => {
        const val = item[valueKey];
        if (value === undefined) setValueCom(val);
        onChange && onChange(val);
        setOpen(false);
    }

    const onChangeQuickReplyBtn = (arr: QuickReplyCodeListProps[]) => {
        onChangeList && onChangeList(arr);
    }

    const onChangeSetting = (arr: QuickReplyCodeListProps[]) => {
        onChangeList && onChangeList(arr);
    }

    const onVisibleChange = (bol: boolean) => {
        if (openSetting) return;
        setOpen(bol);
    }

    const onVisibleChangeSetting = (bol: boolean) => {
        if (constData.current.delOpen) return;
        setOpenSetting(bol);
    }

    // 快捷回复按钮
    const handleQuickReplyBtn = () => {
        return (
            <Popover
                open={open}
                content={
                    <QuickReplyCode
                        rowKey={rowKey}
                        labelKey={labelKey}
                        valueKey={valueKey}
                        add={false}
                        edit={false}
                        sort={false}
                        del={false}
                        list={list}
                        onChange={onChangeQuickReplyBtn}
                        onSelect={onSelect}
                        {...(quickReplyCodeProps && quickReplyCodeProps('select'))}
                    />
                }
                trigger={'click'}
                placement={'bottom-start'}
                onVisibleChange={onVisibleChange}
            >
                {
                    renderQuickReplyBtn || (
                        <Button variant="text" startIcon={<Message />}>
                            {intl('quickReply')}
                        </Button>
                    )
                }
            </Popover>
        )
    }

    // 处理设置按钮
    const handleSetting = () => {
        return (
            <Popover
                open={openSetting}
                content={
                    <QuickReplyCode
                        rowKey={rowKey}
                        labelKey={labelKey}
                        valueKey={valueKey}
                        list={list}
                        placeholder={placeholder}
                        onChange={onChangeSetting}
                        {...(quickReplyCodeProps && quickReplyCodeProps('setting'))}
                        onShowDelete={(bol: boolean) => {
                            constData.current.delOpen = bol;
                        }}
                    />
                }
                trigger={'click'}
                placement={'bottom-start'}
                onVisibleChange={onVisibleChangeSetting}
            >
                <Button.IconButton
                    variant={"text"}
                    className={'set'}
                    toolTipTitle={intl('edit')}
                >
                    <Set />
                </Button.IconButton>
            </Popover>
        )
    }

    const handleHeader = () => {
        return (
            <div className={'quick-reply-header'}>
                {handleQuickReplyBtn()}
                {handleSetting()}
            </div>
        )
    }

    const handleContent = () => {
        return (
            <div className={'quick-reply-content'}>
                <TextField
                    className={'input-box'}
                    multiline={true}
                    hideErrorDom={true}
                    rows={rows}
                    placeholder={placeholder || intl('pleaseEnter')}
                    value={handleValue()}
                    onChange={changeInput}
                />
            </div>
        )
    }

    return (
        <div className={clxs(`${$prefixCls}-quick-reply`, className)} style={style}>
            {handleHeader()}
            {handleContent()}
        </div>
    )
}

export {QuickReplyCode}

export default QuickReply;
