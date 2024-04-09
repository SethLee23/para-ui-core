/*
 * @Author: ygj
 * @Date: 2024-04-08 09:54:49
 * @LastEditTime: 2024-04-09 16:04:55
 * @LastEditors: ygj
 * @Description:
 * @FilePath: /para-ui-core/src/PopMenu/context.ts
 */

import React from 'react';
import { IPopMenuHandler, PopMenuListItemProps, TPopMenuDirection } from './interface';
import { PopoverProps } from '../Popover';

export const PopMenuContext = React.createContext({
    direction: 'left' as TPopMenuDirection,
    props: {} as PopoverProps,
    handle: {} as IPopMenuHandler,
    // 记录当前菜单层级
    menuIndex: -1,
    path: [] as string[],
    value: [] as string[],
    onChange: (value: string[]) => {},
    onClick: (name: string, item?: PopMenuListItemProps, path?: string[]) => {}
});

export const PopMenuProvider = PopMenuContext.Provider;

export const usePopMenuContext = () => {
    return React.useContext(PopMenuContext);
};
