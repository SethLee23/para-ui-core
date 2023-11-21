/**
 * @author Hanz
 * @date 2022/5/30 上午9:59
 * @description tabs
 */
import React, { useState, useEffect, FC, ReactNode } from 'react';
import RcTabs, { TabPane, TabsProps as RcTabsProps, TabPaneProps } from 'rc-tabs';
import { EditableConfig } from 'rc-tabs/lib/interface';
import More from '@para-ui/icons/More';
import Plus from '@para-ui/icons/Plus';
import Close from '@para-ui/icons/Close';
import PopConfirm, { PopConfirmProps } from '../PopConfirm';
import Radio from '../Radio';
import Help, { HelpProps } from '../Help';
import clsx from 'clsx';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import { Tooltip, TooltipProps } from '../Tooltip';
import './index.scss';
export type TabsType = 'line' | 'card' | 'editable-card' | 'track' | 'card-container';
// export type TabsPosition = 'top' | 'right' | 'bottom' | 'left';
export type { TabPaneProps };

export interface TabProps {
    /** tab text */
    label?: ReactNode;
    /** tab panel */
    content?: ReactNode;
    /** tab key */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    value?: any;
    /** 禁用 */
    disabled?: boolean;
    /** 禁用文案提示 */
    disabledTooltip?: TooltipProps;
    /** 可关闭标签 */
    closable?: boolean;
    /** 显示帮助提示 Help */
    showHelp?: boolean;
    /** help props */
    helpProps?: HelpProps;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
    addIcon?: ReactNode;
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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    value?: any;
    /** 是否开启单选 */
    radio?: boolean;
    /** 单选值 */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    radioValue?: any;
    /** 默认单选值 */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    defaultRadioValue?: any;
    /** 线性选项卡导航栏主轴是否具有间距，开启为20px间距，关闭为0间距，默认开启 */
    navWithPadding?: boolean;
    /** 单选值切换的回调 */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onRadioChange?: (radioValue: any) => void;
    /** 新增按钮回调 showAdd 为 true 时有效*/
    onAdd?: (e?: React.MouseEvent) => void;
    /** 切换标签页的回调 */
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onChange?: (activeKey: any, item?: TabProps) => void;
    /** 新增和删除页签的回调 */
    onEdit?: (item: TabProps, e?: React.MouseEvent | React.KeyboardEvent | string, action?: 'add' | 'remove') => void;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [name: string]: any;
}

//tabs
export const Tabs: FC<TabsProps> = props => {
    const {
        type,
        className,
        size,
        onEdit,
        hideAdd,
        centered,
        addIcon,
        moreIcon = <More />,
        editable,
        mode,
        showAdd,
        showPopConfirm,
        popConfirmProps,
        data,
        onChange,
        onAdd,
        children,
        value,
        activeKey,
        radio,
        radioValue,
        defaultRadioValue,
        navWithPadding = true,
        onRadioChange,
        ...restProps
    } = props;
    const intl = useFormatMessage('Tabs', localeJson);
    const prefixCls = `${$prefixCls}-tabs`;
    const inType = type ?? mode;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [radioValueCom, setRadioValueCom] = useState<any>(defaultRadioValue);
    useEffect(() => {
        radioValue !== undefined && setRadioValueCom(radioValue);
    }, [radioValue]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onRadioChangeCom = (val: any) => {
        radioValue === undefined && setRadioValueCom(val);
        onRadioChange?.(val);
    };

    const getCurrItem = (key?: string) => {
        let currItem: TabProps = {};
        let tKey = key;
        if (data) {
            currItem = data.find((_: TabProps) => String(_.value) === key) || {};
            if (currItem?.value !== undefined) tKey = currItem.value;
        }
        return { currItem, tKey };
    };

    let inEditable: EditableConfig | undefined;
    //可编辑标签
    if (inType === 'editable-card' || editable) {
        inEditable = {
            onEdit: (editType, { key, event }) => {
                if (editType === 'add') {
                    if (onAdd) onAdd(event as React.MouseEvent);
                    else onEdit?.({}, event, editType);
                } else {
                    const { currItem, tKey } = getCurrItem(key);
                    onEdit?.(currItem, tKey, editType);
                }
            },
            removeIcon: <Close />,
            addIcon: addIcon || <Plus />,
            showAdd: hideAdd !== true && showAdd !== false
        };
    }

    //onchange
    const handleChange = (newActiveKey: string) => {
        const { currItem, tKey } = getCurrItem(newActiveKey);
        onChange?.(tKey, currItem);
    };
    //渲染closeIcon
    const renderCloseIcon = (item: TabProps) => {
        const { closable, closeIcon } = item;
        if (closable === false) return null;
        if (!showPopConfirm) {
            return closeIcon || <Close />;
        }
        return (
            <span onClick={(ev: React.MouseEvent) => ev.stopPropagation()}>
                <PopConfirm
                    content={intl({ id: 'confirmDelete' })}
                    placement={'top'}
                    {...popConfirmProps}
                    onOk={() => onEdit?.(item, item.value, 'remove')}
                >
                    {closeIcon || <Close />}
                </PopConfirm>
            </span>
        );
    };
    //渲染tab
    const renderTab = () => {
        if (!data?.length) return children;
        const showRadio = mode === 'card-container' && radio;
        return data.map((item: TabProps) => {
            const { label, content, value, showHelp, helpProps, disabledTooltip, ...restTabProps } = item;
            let labelNode =
                showHelp || showRadio ? (
                    <span className={`${$rcPrefixCls}-tabs-tab-help`}>
                        {showRadio && (
                            <Radio
                                checked={radioValueCom === value}
                                onChange={() => onRadioChangeCom(value)}
                            />
                        )}
                        {label}
                        {showHelp && (
                            <Help
                                placement={'bottom-start'}
                                {...helpProps}
                                title={helpProps?.title ?? ''}
                            />
                        )}
                    </span>
                ) : (
                    label
                );
            if (disabledTooltip)
                labelNode = (
                    <Tooltip
                        disabled
                        placement={'bottom-start'}
                        {...disabledTooltip}
                    >
                        {labelNode}
                    </Tooltip>
                );

            return (
                <TabPane
                    {...restTabProps}
                    tab={labelNode}
                    key={value}
                    closeIcon={renderCloseIcon(item)}
                >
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

    //是否有子节点
    const hasChildNode = () => {
        let hasChild: boolean;
        if (data?.length) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            hasChild = data.some((_: any) => _.content);
        } else {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            hasChild = React.Children.toArray(children).some((_: any) => _.props.children);
        }
        return !hasChild;
    };

    return (
        <RcTabs
            activeKey={getActiveKey()}
            moreTransitionName={`${$rcPrefixCls}-tabs-slide-up`}
            {...restProps}
            className={clsx(
                prefixCls,
                {
                    [`${prefixCls}-${size}`]: size,
                    [`${prefixCls}-line`]: !inType || inType === 'line',
                    [`${prefixCls}-editable-line`]: (!inType || inType === 'line') && editable,
                    [`${prefixCls}-card`]: ['card', 'editable-card'].includes(inType as string),
                    [`${prefixCls}-editable-card`]: inType === 'editable-card',
                    [`${prefixCls}-track`]: inType === 'track',
                    [`${prefixCls}-editable-track`]: inType === 'track' && editable,
                    [`${prefixCls}-card-container ${prefixCls}-card`]: inType === 'card-container',
                    [`${prefixCls}-centered`]: centered,
                    [`${prefixCls}-no-child`]: hasChildNode(),
                    [`${$rcPrefixCls}-nav-padding`]: navWithPadding
                },
                className
            )}
            editable={inEditable}
            moreIcon={moreIcon}
            prefixCls={`${$rcPrefixCls}-tabs`}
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

export default Tabs as mergedTabs;
