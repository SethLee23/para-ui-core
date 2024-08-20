/*
 * @Author: ygj
 * @Date: 2024-04-07 16:10:07
 * @LastEditTime: 2024-04-09 16:05:29
 * @LastEditors: ygj
 * @Description: 下拉级联菜单Item
 * @FilePath: /para-ui-core/src/PopMenu/item.tsx
 */
import clsx from 'clsx';
import React, { FC } from 'react';
import { $prefixCls } from '../GlobalContext/constant';
import { usePopMenuContext } from './context';
import PopMenu from './index';
import { PopMenuListItemProps } from './interface';
import Right from '@para-ui/icons/Right';
import AutoTips from '../AutoTips';
import Tooltip from '../Tooltip';
import Help from '../Help';
const PopMenuItem: FC<PopMenuListItemProps> = p => {
    const { title, children, disabled } = p;
    const { direction, props, handle, menuIndex, value, onChange, path, onClick } = usePopMenuContext();
    const [childVisible, setChildVisible] = React.useState(false);
    const getArrow = () => {
        return <div className={'item-arrow'}>{<Right />}</div>;
    };
    const currentValue: string = value?.[menuIndex];

    // 点击菜单项
    const clickItem = (item: PopMenuListItemProps, close: boolean) => {
        // 点击有子菜单的菜单项,不关闭菜单
        if (close) {
            handle.closeMenu();
            const newValue = [...path];
            newValue[menuIndex] = item.name;
            onChange(newValue);
            if (item.onClick) {
                item.onClick(item.name, item, path);
            }
            onClick?.(item.name, item, path);
        }
    };

    /** 是否点击关闭 */
    const getItem = (item: PopMenuListItemProps, close: boolean) => {
        if (item.render) {
            return item?.render(handle);
        } else {
            const contents = (
                <>
                    <AutoTips>{title}</AutoTips>
                    {item.help && (
                        <Help
                            className="item-help"
                            title={item.help}
                        />
                    )}
                    {children ? getArrow() : null}
                </>
            );
            if (item.disabled) {
                return (
                    <Tooltip
                        title={item.disabledTip}
                        disabled={item.disabled}
                        className="pop-menu-item"
                    >
                        <div className="pop-menu-item pop-menu-item-disabled">{contents}</div>
                    </Tooltip>
                );
            }
            return (
                <div
                    className={clsx(
                        'pop-menu-item',
                        { 'pop-menu-item-select': currentValue === item.name },
                        { 'pop-menu-item-hover': childVisible }
                    )}
                    onClick={() => clickItem(item, close)}
                >
                    {contents}
                </div>
            );
        }
    };

    if (children && !disabled) {
        return (
            <PopMenu
                {...props}
                data={children}
                placement={direction === 'right' ? 'right-start' : 'left-start'}
                className={clsx(`${$prefixCls}-pop-menu-item-content`, props.contentClassName)}
                overlayInnerStyle={{ minWidth: 'auto', ...props.overlayInnerStyle }}
                contentClassName={'item-content'}
                offset={[direction === 'right' ? 4 : -4, -5]}
                path={[...path, p.name]}
                onVisibleChange={visible => {
                    props.onVisibleChange?.(visible);
                    setChildVisible(visible);
                }}
            >
                {getItem(p, false)}
            </PopMenu>
        );
    }
    return getItem(p, true);
};

export default PopMenuItem;
