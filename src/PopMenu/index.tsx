/*
 * @Author: ygj
 * @Date: 2024-04-07 14:54:07
 * @LastEditTime: 2024-04-09 16:05:16
 * @LastEditors: ygj
 * @Description: 下拉级联菜单
 * @FilePath: /para-ui-core/src/PopMenu/index.tsx
 */

import clsx from 'clsx';
import React, { FC } from 'react';
import { $prefixCls } from '../GlobalContext/constant';
import Popover from '../Popover';
import { PopMenuProvider, usePopMenuContext } from './context';
import { useComponentWidth } from './hooks';
import './index.scss';
import PopMenuList from './list';
import { PopMenuProps, PopMenuGroupItemProps } from './interface';

//popover
export const PopMenu: FC<PopMenuProps> = props => {
    const {
        overlayClassName,
        data,
        children,
        menuClassName,
        menuStyle,
        contentClassName,
        contentStyle,
        value,
        onChange,
        onClick,
        path,
        ...restProps
    } = props;
    const { width, ref } = useComponentWidth([children]);
    const wrapRef = React.useRef<any>();
    const { handle, menuIndex } = usePopMenuContext();
    const getContent = () => {
        // 已分组数据
        const groups: PopMenuGroupItemProps[] = [];
        // 未分组数据
        const unGroup: PopMenuGroupItemProps = { list: [] };
        // 生成分组数据
        data.forEach(item => {
            if (typeof item === 'object' && item !== null && 'list' in item) {
                groups.push(item as PopMenuGroupItemProps);
            } else {
                unGroup.list.push(item);
            }
        });
        unGroup.list?.length && groups.push(unGroup);
        return (
            <>
                {groups.map((group, index) => {
                    return (
                        <PopMenuList
                            key={index}
                            direction={restProps.direction}
                            list={group.list}
                            className={clsx(menuClassName, { 'pop-menu-separator': index !== groups.length - 1 })}
                            style={menuStyle}
                        />
                    );
                })}
            </>
        );
    };

    const getPlacement = () => {
        if (restProps.placement) {
            return restProps.placement;
        }
        return restProps.direction === 'right' ? 'bottomLeft' : 'bottomRight';
    };

    return (
        <PopMenuProvider
            value={{
                // 当前菜单层级
                menuIndex: menuIndex + 1,
                // 菜单路径,(不包含当前)
                path: path || [],
                direction: restProps.direction || 'left',
                props,
                value: value || [],
                onChange: onChange || (() => {}),
                onClick: onClick || (() => {}),
                handle: {
                    closeMenu: () => {
                        if (typeof restProps?.visible === 'undefined') {
                            wrapRef?.current?.close();
                            handle && handle?.closeMenu?.();
                        }
                    }
                }
            }}
        >
            <Popover
                {...restProps}
                isPopover={true}
                ref={wrapRef}
                overlayClassName={clsx(`${$prefixCls}-pop-menu`, overlayClassName)}
                overlayInnerStyle={{ minWidth: width, ...restProps.overlayInnerStyle }}
                content={getContent()}
                placement={getPlacement()}
            >
                <div
                    ref={ref}
                    className={clsx(`${$prefixCls}-pop-menu-content`, contentClassName)}
                    style={contentStyle}
                >
                    {children}
                </div>
            </Popover>
        </PopMenuProvider>
    );
};

PopMenu.displayName = 'PopMenu';

export default PopMenu;
