/*
 * @Author: ygj
 * @Date: 2024-04-07 15:23:15
 * @LastEditTime: 2024-04-09 16:05:38
 * @LastEditors: ygj
 * @Description: 下拉级联菜单菜单列表
 * @FilePath: /para-ui-core/src/PopMenu/list.tsx
 */
import React, { FC } from 'react';
import { PopMenuListItemProps, PopMenuListProps } from './interface';
import PopMenuItem from './item';
import clsx from 'clsx';
const PopMenuList: FC<PopMenuListProps> = ({ list, className, style }) => {
    return (
        <div
            className={clsx('pop-menu-list', className)}
            style={style}
        >
            {list.map(item => {
                if (React.isValidElement(item)) {
                    return item;
                }
                const newItem = item as PopMenuListItemProps;
                return (
                    <PopMenuItem
                        key={newItem.name}
                        {...newItem}
                    />
                );
            })}
        </div>
    );
};

export default PopMenuList;
