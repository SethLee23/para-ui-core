/**
 * @author Hanz
 * @date 2022/5/30 上午9:59
 * @description tabs
 */
import React, {FC} from 'react';
import RcTabs, {TabPane, TabsProps as
        RcTabsProps, TabPaneProps} from 'rc-tabs';
import {EditableConfig} from 'rc-tabs/lib/interface';
import More from "@para-ui/icons/More";
import Plus from "@para-ui/icons/Plus";
import Close from "@para-ui/icons/Close";
import clsx from "clsx";
import './index.scss';

export type TabsType = 'line' | 'card' | 'editable-card';
export type TabsPosition = 'top' | 'right' | 'bottom' | 'left';
export type {TabPaneProps};

export interface TabsProps extends Omit<RcTabsProps, 'editable'> {
    type?: TabsType;
    size?: 'small' | 'medium' | 'large';
    hideAdd?: boolean;
    centered?: boolean;
    addIcon?: React.ReactNode;
    onEdit?: (e: React.MouseEvent | React.KeyboardEvent | string, action: 'add' | 'remove') => void;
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
        ...restProps
    } = props;
    const prefixCls = 'paraui-tabs';

    let editable: EditableConfig | undefined;
    if (type === 'editable-card') {
        editable = {
            onEdit: (editType, {key, event}) => {
                onEdit?.(editType === 'add' ? event : key!, editType);
            },
            removeIcon: <Close/>,
            addIcon: addIcon || <Plus/>,
            showAdd: hideAdd !== true
        };
    }

    return (
        <RcTabs
            moreTransitionName={'paraui-tabs-slide-up'}
            {...restProps}
            className={clsx(
                {
                    [`${prefixCls}-${size}`]: size,
                    [`${prefixCls}-card`]: ['card', 'editable-card'].includes(type as string),
                    [`${prefixCls}-editable-card`]: type === 'editable-card',
                    [`${prefixCls}-centered`]: centered
                },
                className
            )}
            editable={editable}
            moreIcon={moreIcon}
            prefixCls={prefixCls}
        />
    );
};

type mergedTabs = typeof Tabs & {
    TabPane: typeof TabPane;
};

(Tabs as mergedTabs).TabPane = TabPane;

export default (Tabs as mergedTabs);
