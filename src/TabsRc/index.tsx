/**
 * @author Hanz
 * @date 2022/5/30 上午9:59
 * @description tabs
 */
import React, {FC, ReactNode} from 'react';
import RcTabs, {TabPane, TabsProps as RcTabsProps, TabPaneProps} from 'rc-tabs';
import {EditableConfig} from 'rc-tabs/lib/interface';
import More from "@para-ui/icons/More";
import Plus from "@para-ui/icons/Plus";
import Close from "@para-ui/icons/Close";
import {PopConfirmProps} from "../PopConfirm";
import clsx from "clsx";
import './index.scss';

export type TabsType = 'line' | 'card' | 'editable-card' | 'track' | 'card-container';
export type TabsPosition = 'top' | 'right' | 'bottom' | 'left';
export type {TabPaneProps};

export interface TabProps {
    /** tab text */
    label?: ReactNode;
    /** tab panel */
    content?: ReactNode;
    /** tab key */
    value?: any;
    /** 禁用 */
    disabled?: boolean;
    /** 可关闭标签 */
    closable?: boolean;

    [name: string]: any;
}

export interface TabsProps extends Omit<RcTabsProps, 'editable'> {
    /** tabs 类型 */
    type?: TabsType;
    /** 模式:线性、卡片*/
    mode?: TabsType;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 隐藏添加图标 */
    hideAdd?: boolean;
    /** 标签居中展示 */
    centered?: boolean;
    /** 添加图标 */
    addIcon?: React.ReactNode;
    /** 编辑标签 */
    editable?: boolean;
    /** 显示添加图标 */
    showAdd?: boolean;
    /**显示 popconfirm，editable 为true 有效*/
    showPopConfirm?: boolean;
    /** popConfirm props*/
    popConfirmProps?: PopConfirmProps;
    /** 数据列表*/
    data?: TabProps[];
    /** 选中的 value*/
    value?: any;
    /** 显示tooltip*/
    showToolTip?: boolean;
    /** 新增按钮回调 showAdd 为 true 时有效*/
    onAdd?: (e?: React.MouseEvent) => void;
    /** 切换标签页的回调 */
    onChange?: (activeKey: any, tabData?: TabProps) => void;
    /** 新增和删除页签的回调 */
    onEdit?: (tabData: TabProps, e?: React.MouseEvent | React.KeyboardEvent | string, action?: 'add' | 'remove') => void;
}

//tabs
export const Tabs: FC<TabsProps> = (props) => {
    const {
        type,
        className,
        size,
        onEdit,
        hideAdd,
        centered,
        addIcon,
        moreIcon = <More/>,
        editable,
        mode,
        showAdd,
        showPopConfirm = false,
        popConfirmProps,
        data,
        showToolTip = false,
        onChange,
        onAdd,
        children,
        value,
        activeKey,
        ...restProps
    } = props;
    const prefixCls = 'paraui-tabs';
    const inType = type ?? mode;

    let inEditable: EditableConfig | undefined;
    if (inType === 'editable-card' || editable) {
        inEditable = {
            onEdit: (editType, {key, event}) => {
                let currItem: TabsProps = {};
                if (data) {
                    currItem = data.find((_: TabProps) => String(_.value) === key) || {};
                }
                if (editType === 'add') onAdd?.(event as React.MouseEvent);
                onEdit?.(currItem, editType === 'add' ? event : key!, editType);
            },
            removeIcon: <Close/>,
            addIcon: addIcon || <Plus/>,
            showAdd: hideAdd !== true && showAdd !== false
        };
    }

    //onchange
    const handleChange = (newActiveKey: string) => {
        let tKey = newActiveKey;
        let currItem: TabsProps = {};
        if (data) {
            currItem = data.find((_: TabProps) => String(_.value) === newActiveKey) || {};
            if (currItem?.value !== undefined) tKey = currItem.value;
        }
        onChange?.(tKey, currItem);
    };
    //渲染tab
    const renderTab = () => {
        if (!data?.length) return children;
        return data.map((item: TabProps) => {
            let {label, content, value, ...restTabProps} = item;
            return (
                <TabPane tab={label} key={value} {...restTabProps}>
                    {content}
                </TabPane>
            );
        });
    };
    //active key
    const getActiveKey = () => {
        const inActiveKey = activeKey ?? value;
        if (inActiveKey !== undefined) return String(inActiveKey);
        return undefined;
    };

    return (
        <RcTabs
            activeKey={getActiveKey()}
            moreTransitionName={'paraui-tabs-slide-up'}
            {...restProps}
            className={clsx(
                {
                    [`${prefixCls}-${size}`]: size,
                    [`${prefixCls}-card`]: ['card', 'editable-card'].includes(inType as string),
                    [`${prefixCls}-editable-line`]: (!inType || inType === 'line') && editable,
                    [`${prefixCls}-editable-card`]: inType === 'editable-card',
                    [`${prefixCls}-track`]: inType === 'track',
                    [`${prefixCls}-card-container ${prefixCls}-card`]: inType === 'card-container',
                    [`${prefixCls}-centered`]: centered
                },
                className
            )}
            editable={inEditable}
            moreIcon={moreIcon}
            prefixCls={prefixCls}
            onChange={handleChange}
        >
            {renderTab()}
        </RcTabs>
    );
};

type mergedTabs = typeof Tabs & {
    TabPane: typeof TabPane;
};

(Tabs as mergedTabs).TabPane = TabPane;

export default (Tabs as mergedTabs);
