/**
 * @author Hanz
 * @date 2021/8/5 下午3:10
 * @description 标签页
 */
import React, {FunctionComponent, ReactNode} from 'react';
import {Tabs as MuiTabs, Tab, TabsProps as MuiTabsProps} from "@material-ui/core";
import CloseIcon from "@para-ui/icons/Close";
import Tooltip from '../Tooltip';
import clsx from "clsx";
import './index.scss';

//tab属性接口
export interface TabProps {
    /** 标签*/
    label?: ReactNode;
    /** 选中value*/
    value?: any;
    /** 禁用*/
    disabled?: boolean;
    /** cls*/
    className?: string;
    /** 可关闭标签*/
    closable?: boolean;
    /** 鼠标悬浮显示关闭图标 */
    interactive?: boolean;

    [name: string]: any;
}

//tabs属性
export interface TabsProps extends Omit<MuiTabsProps, 'onChange'> {
    /** 模式:线性、卡片*/
    mode?: 'line' | 'card' | 'track';
    /**可编辑标签页*/
    editable?: boolean;
    /** 数据列表*/
    data?: Array<TabProps>;
    /** 显示tooltip*/
    showToolTip?: boolean;
    /** 切换标签页的回调 */
    onChange?: (value: any, tabData?: TabProps, event?: React.ChangeEvent) => void;
    /** 关闭标签页的回调*/
    onEdit?: (tabData: TabProps, event?: React.MouseEvent) => void;
}

//选项卡
export const Tabs: FunctionComponent<TabsProps> = (props: TabsProps) => {
    const {
        mode = 'line',
        editable = false,
        data = [],
        showToolTip = false,
        orientation = 'horizontal',
        className,
        onChange,
        onEdit,
        ...restProps
    } = props;

    //cls
    const makeCls = () => {
        return clsx('paraui-tabs',
            className,
            `paraui-tabs-${orientation}`,
            {
                'paraui-tabs-card': mode === 'card',
                'paraui-tabs-card--editable': mode === 'card' && editable,
                'paraui-tabs-track': mode === 'track',
            }
        );
    };
    //生成label
    const generateLabel = (item: TabProps): ReactNode => {
        let {label = '', closable, interactive} = item;
        let contentCls = clsx('paraui-tabs-tab-content', {
            'paraui-tabs-tab-content--interactive': editable && interactive
        });
        let editableIcon = clsx(
            'paraui-tabs-tab-editable-icon',
            interactive && 'paraui-tabs-tab-editable-icon--interactive'
        );

        let labelNode = (
            showToolTip ? <Tooltip title={label!} placement={orientation === 'horizontal' ? 'bottom' : 'right'}>
                    <span className={contentCls}>{label}</span>
                </Tooltip>
                : <span className={contentCls}>{label}</span>
        );
        //关闭图标
        let renderCloseIcon = () => {
            if (closable === false) return null;
            return (
                <span
                    className={editableIcon}
                    onClick={(evt: React.MouseEvent) => handleEdit(item, evt)}><CloseIcon/></span>
            );
        };

        if (editable) { //可编辑
            return (
                <span className={'paraui-tabs-tab-editable'}>
                    {labelNode}
                    {renderCloseIcon()}
                </span>
            );
        }
        return labelNode;
    };

    //处理change
    const handleChange = (event: React.ChangeEvent<any>, value: any): void => {
        let selectItem: TabProps = {};
        if (typeof value === 'number')
            selectItem = data[value];
        else
            selectItem = data.find((_: TabProps) => _.value === value) || {};
        onChange?.(value, selectItem, event);
    };

    //点击关闭按钮
    const handleEdit = (data: TabsProps, evt: React.MouseEvent) => {
        evt.stopPropagation();
        onEdit?.(data, evt);
    };

    //渲染tab
    const renderTab = () => {
        if (!data?.length) return null;
        return data.map((item: TabProps, index: number) => {
            let {value, disabled, className} = item;

            return (
                <Tab
                    value={value}
                    disabled={disabled}
                    key={index}
                    disableRipple
                    label={generateLabel(item)}
                    className={clsx('paraui-tabs-tab', className)}
                    classes={{selected: 'paraui-tabs-tab--selected'}}
                />
            );
        });
    };

    return (
        <MuiTabs className={makeCls()}
                 indicatorColor="primary"
                 textColor="inherit"
                 orientation={orientation}
                 TabIndicatorProps={{children: <span/>, datatype: 'indicator', className: 'paraui-tabs-indicator'}}
                 TabScrollButtonProps={{className: 'paraui-tabs-scrollbtn'}}
                 onChange={handleChange}
                 {...restProps}>
            {renderTab()}
        </MuiTabs>
    );
};
export default Tabs;
