/**
 * @author linhd
 * @date 2021/8/10 15:34
 * @description 横向菜单详情list
 */
import React, { FunctionComponent, useState, useEffect, useMemo, useCallback, ReactNode, useRef } from 'react';
import { Popover } from '../Popover';
import Down from '@para-ui/icons/Down';
import * as iconList from '@para-ui/icons';
import More from '@para-ui/icons/More';
import { DeepClone, UUID } from '@paraview/lib';
import { MenuListProps, MenuChildrenProps } from './interface';
import { $prefixCls } from '../GlobalContext/constant';

/**
 * @description 处理菜单标签
 * 默认div,最后一级为a标签
 * */
const handMenuEle = (children?: MenuChildrenProps[]) => {
    let Ele: any = 'div';
    const lastOne = !children || children.length === 0;
    if (lastOne) {
        Ele = 'a';
    }
    return Ele;
};

/**
 * 处理菜单href地址
 * */
const handHref = (children: MenuChildrenProps[] = [], path?: string, href?: string) => {
    const lastOne = !children || children.length === 0;
    if (lastOne) {
        return {
            href: href ? href : `#${path}`
        };
    }
    return {};
};

// 弹出菜单
const MenuItemPopper: FunctionComponent<MenuChildrenProps> = (props: MenuChildrenProps) => {
    const {
        idMenuLast,
        selectMenu = '',
        onClickMenu,
        list = [],
        onMouseEnter,
        onMouseLeave,
        level = 1,
        className
    } = props;
    const [openChild, setOpenChild] = useState<number | null>(null);
    const [childPos, setChildPos] = useState<any>(null);
    const [childList, setChildList] = useState<MenuListProps[]>([]);
    const [timerJson] = useState<any>({});

    useEffect(() => {
        return () => {
            clearTimeout(timerJson.leaveTimer);
        };
    }, []);

    /**
     * 移入
     * @param item {MenuChildrenProps} 移入当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const mouseEnterItem = (item: MenuChildrenProps, index: number) => (e: any) => {
        // 防止火狐浏览器一直重绘,死循环,不触发点击事件了
        /*if (timerJson.lastItem && timerJson.lastItem.path === item.path) {
            return;
        }
        timerJson.lastItem = item;*/
        clearTimeout(timerJson.leaveTimer);
        timerJson.leaveTimer = setTimeout(() => {
            let childListHand: MenuListProps[] = [item];
            if (item.children && item.children.length > 0) {
                childListHand = item.children;
            }
            const target: any = e.target;
            setChildPos(target);
            setChildList(childListHand);
            setOpenChild(index);
        }, 50);
    };

    /**
     * 移出
     * @param item {MenuChildrenProps} 移出当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const mouseLeaveItem = (item: MenuChildrenProps, index: number) => (e: any) => {
        clearTimeout(timerJson.leaveTimer);
        timerJson.leaveTimer = setTimeout(() => {
            setOpenChild(null);
            setChildPos(null);
            setChildList([]);
        });
    };

    /**
     * 点击菜单
     * @param item {MenuChildrenProps} 当前项参数
     * @param e 当前元素
     */
    const clickMenu = (item: MenuChildrenProps) => (e: any) => {
        e.preventDefault();
        if (item.children && item.children.length > 0) return;
        onClickMenu && onClickMenu(item);
        onMouseLeave && onMouseLeave();
    };

    /**
     * 处理icon
     * @param item {MenuChildrenProps} 当前项参数
     * @return {ReactNode} 返回图标元素
     */
    const handIcon = (item: MenuChildrenProps) => {
        const icon: any = item.icon;
        if (icon) {
            const iconCom = (iconList as any)[icon];
            if (iconCom) return iconCom();
            return icon;
        }
    };

    /**
     * 处理箭头
     * @param item {MenuChildrenProps} 当前项参数
     * @return {ReactNode} 返回图标元素
     */
    const handArrow = (item: MenuChildrenProps) => {
        const children: any = item.children;
        if (children && children.length > 0) return <Down />;
    };

    /**
     * 处理子菜单项class
     * @param item {MenuChildrenProps} 当前项参数
     * @return {string} 返回图标元素
     */
    const handItemClass = (item: MenuChildrenProps) => {
        let str: string = 'menu-item-popper-content-item';
        const selectMenuLast: any[] = idMenuLast && idMenuLast[selectMenu]; // 当前选中菜单的 所有上下级 一条线
        if (selectMenuLast && selectMenuLast.indexOf(item.path) !== -1) {
            str += ' menu-item-popper-content-item-select';
        }
        return str;
    };

    /**
     * 处理MenuPopover样式类名
     * @return {string} class名
     */
    const handPopoverClass = () => {
        let str: string = 'menu-item-popper';
        if (level !== 1) str += ' menu-item-popper-child';
        if (className) str += ` ${className}`;
        return str;
    };

    /**
     * 子菜单
     * @param item {MenuChildrenProps} 当前项参数
     * @param index {number} 下标
     * @return {ReactNode} 节点内容
     */
    const ChildMenu = useCallback(
        (item: MenuChildrenProps, index: number) => {
            return (
                <>
                    {item.children && item.children.length > 0 && openChild === index && (
                        <MenuItemPopper
                            open={openChild === index}
                            anchorEl={childPos}
                            list={childList}
                            idMenuLast={idMenuLast}
                            selectMenu={selectMenu}
                            onClickMenu={onClickMenu}
                            onMouseEnter={onMouseEnter}
                            onMouseLeave={onMouseLeave}
                            level={level + 1}
                        />
                    )}
                </>
            );
        },
        [openChild, childPos, childList, idMenuLast, selectMenu, onClickMenu, onMouseEnter, onMouseLeave, level]
    );

    /** 内容 */
    const ContentMemo = useMemo(() => {
        return (
            <div className="menu-item-popper-content">
                {list.map((item: MenuChildrenProps, index: number) => {
                    const icon: any = handIcon(item);
                    const arrow: any = handArrow(item);
                    const Ele: any = handMenuEle(item.children);
                    return (
                        <div
                            className={handItemClass(item)}
                            onMouseLeave={mouseLeaveItem(item, index)}
                            onMouseEnter={mouseEnterItem(item, index)}
                            key={index}
                        >
                            <Ele
                                className="menu-item-popper-content-item-content"
                                onClick={clickMenu(item)}
                                {...handHref(item.children, item.path, item.href)}
                            >
                                {/* icon */}
                                {icon && <span className="menu-item-icon">{icon}</span>}
                                {/* label */}
                                <span className="menu-item-label">{item.label}</span>
                                {/* 箭头 */}
                                {arrow && <span className="menu-item-arrow">{arrow}</span>}
                                {/* 子菜单 */}
                                {ChildMenu(item, index)}
                            </Ele>
                        </div>
                    );
                })}
            </div>
        );
    }, [
        list,
        onClickMenu,
        openChild,
        childPos,
        childList,
        idMenuLast,
        selectMenu,
        onClickMenu,
        onMouseEnter,
        onMouseLeave,
        level
    ]);

    return <div className={handPopoverClass()}>{ContentMemo}</div>;
};

export const HorizontalMenu: FunctionComponent<MenuListProps> = (props: MenuListProps) => {
    const { list, selectMenu = '', onClickMenu, className, moreCustomize } = props;
    const [openChild, setOpenChild] = useState<boolean>(false); // 侧边展开子菜单
    const [openChildIndex, setOpenChildIndex] = useState<number | null>(null); // 侧边菜单第几项
    const [childPos, setChildPos] = useState<any>(null); // 侧边子菜单定位
    const [childList, setChildList] = useState<MenuListProps[]>([]); // 侧边子菜单数据
    const [selectMenuCom, setSelectMenuCom] = useState<string>(''); // 当前选中菜单id
    const [idMenuLast, setIdMenuLast] = useState<any>({}); // 最后一级菜单所有层级id
    const [menuLevelMapping, setMenuLevelMapping] = useState<any>({}); // 菜单层级mapping
    const [morePos, setMorePos] = useState<number | null>(null); // 超出在原始位置
    const [timerJson] = useState<any>({});
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (selectMenu !== selectMenuCom) setSelectMenuCom(selectMenu);
    }, [selectMenu]);

    useEffect(() => {
        handList(list || []);
        changeSize();
        window.addEventListener('resize', changeSize);
        return () => {
            window.removeEventListener('resize', changeSize);
            clearTimeout(timerJson.timerResize);
        };
    }, [list]);

    /** 改变屏幕大小 */
    const changeSize = () => {
        clearTimeout(timerJson.timerResize);
        handleCloseMore();
        timerJson.timerResize = setTimeout(() => {
            setMorePos((list || []).length);
            handMultiline();
        }, 100);
    };

    /**
     * 不换行 计算
     * @param index 下标
     */
    const handMultiline = (index?: any) => {
        if (index === null || index === 0) return;
        if (index === undefined) index = (list || []).length;
        const boxDom: HTMLDivElement | null = menuRef.current;
        if (!boxDom) return;
        if (boxDom.scrollHeight > boxDom.clientHeight) {
            const num: number = Number(index) - 1;
            // 超出
            setMorePos(num);
            handMultiline(num);
        } else {
            // 一行
            if ((list || []).length <= index) handleCloseMore();
        }
    };

    // 关闭显示更多
    const handleCloseMore = () => {
        //setOpenMoreCom(false);
    };

    /**
     * 处理菜单数据
     * @param dataArr {MenuChildrenProps} 当前菜单数据
     */
    const handList = (dataArr: MenuChildrenProps[]) => {
        const json: any = {};
        const idMap: any = {}; // 所有id,层级map
        const idMapLast: any = {}; // 最后一层菜单,层级map
        const selectMenuLevelMapping: any = {}; // 菜单层级mapping
        const recurrenceFunc = (daraChildArr: MenuChildrenProps[], parent?: any, level?: number) => {
            for (let i = 0, l = daraChildArr.length; i < l; i++) {
                const item: any = daraChildArr[i];
                const path: string = item.path;
                json[path] = item;
                const levelCom: number = level === undefined ? i : level;
                if (parent) {
                    const idList: any = DeepClone(idMap[parent.path] || []);
                    idList.push(path);
                    idMap[path] = [...idList];
                } else {
                    // 不存在parent,第一级
                    idMap[path] = [path];
                }
                if (item.children && item.children.length > 0) {
                    recurrenceFunc(item.children, item, levelCom);
                } else {
                    // 不存在children,为点击菜单选项
                    idMapLast[path] = idMap[path];
                    selectMenuLevelMapping[path] = levelCom;
                }
            }
        };
        recurrenceFunc(dataArr);
        //setJsonMenu(json);
        setMenuLevelMapping(selectMenuLevelMapping);
        setIdMenuLast(idMapLast);
        //console.log(idMapLast, selectMenuLevelMapping)
    };

    /**
     * 鼠标移入
     * @param item {MenuChildrenProps} 移入当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const mouseOverFunc = (item: MenuChildrenProps, index: number) => (e: any) => {
        let childListHand: MenuListProps[] = [];
        if (item.children && item.children.length > 0) {
            childListHand = item.children;
        }
        if (childListHand.length === 0) return leaveFunc();
        setOpenChildIndex(index);
        setChildPos(e.target);
        setChildList(childListHand);
        setOpenChild(true);
    };

    /** 移出事件 */
    const leaveFunc = () => {
        setOpenChild(false);
        setChildPos(null);
        setChildList([]);
        setOpenChildIndex(null);
    };

    /** 移出子菜单 */
    const onMouseLeaveChild = () => {
        leaveFunc();
    };

    /**
     * 点击菜单
     * @param item {MenuChildrenProps | false} 当前项参数
     */
    const clickMenu = (item: MenuChildrenProps | false) => {
        onClickMenu && onClickMenu(item);
    };

    /**
     * 处理classItem
     * @param item {MenuChildrenProps} 当前项参数
     * @param index {number} 下标
     */
    const handClassItem = (item: MenuChildrenProps, index: number) => {
        let str: any = 'horizontal-menu-list-item';
        const selectMenuLast: any[] = idMenuLast[selectMenuCom]; // 当前选中菜单的 所有上下级 一条线
        if (selectMenuLast && selectMenuLast.indexOf(item.path) !== -1) str += ' horizontal-menu-list-item-select';
        if (openChildIndex === index) str += ' horizontal-menu-list-item-hover';
        return str;
    };

    /**
     * 处理icon
     * @param item {MenuChildrenProps} 当前项参数
     */
    const handIcon = (item: MenuChildrenProps) => {
        const icon: any = item.icon;
        if (icon) {
            const iconCom = (iconList as any)[icon];
            if (iconCom) return iconCom();
            return icon;
        }
    };

    /**
     * 处理箭头
     * @param item {MenuChildrenProps} 当前项参数
     */
    const handArrow = (item: MenuChildrenProps) => {
        const children: any = item.children;
        if (children && children.length > 0) return <Down />;
    };

    /** 收缩弹出框菜单 */
    const MenuItemPopperMemo = useMemo(() => {
        return (
            <>
                {openChild && (
                    <MenuItemPopper
                        open={openChild}
                        anchorEl={childPos}
                        list={childList}
                        idMenuLast={idMenuLast}
                        selectMenu={selectMenuCom}
                        onClickMenu={clickMenu}
                        onMouseLeave={onMouseLeaveChild}
                        level={1}
                    />
                )}
            </>
        );
    }, [openChild, childPos, childList, idMenuLast, selectMenuCom, onClickMenu, timerJson]);

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'horizontal-menu-list';
        if (className) str += ` ${className}`;
        return str;
    };

    /**
     * 移入更多
     * @param e 元素
     */
    const mouseOverFuncMore = (e: any) => {
        clearTimeout(timerJson.leaveTimer);
        const childListHand: MenuListProps[] = [];
        for (let i = Number(morePos), l = (list || []).length; i < l; i++) {
            childListHand.push((list || [])[i]);
        }
        setOpenChildIndex(morePos);
        setChildPos(e.target);
        setChildList(childListHand);
        setOpenChild(true);
    };

    /**
     * 处理class
     * @return class名
     */
    const handClassItemMore = () => {
        let str: any = ' horizontal-menu-list-item';
        const selectMenuLevel: number = menuLevelMapping[selectMenuCom];
        if (morePos !== null && morePos <= selectMenuLevel) str += ' horizontal-menu-list-item-select';
        if (openChildIndex === morePos) str += ' horizontal-menu-list-item-hover';
        return str;
    };

    const onVisibleChange = (bol: boolean) => {
        if (bol) return;
        leaveFunc();
    };

    return (
        <div
            className={handClass()}
            ref={menuRef}
        >
            {(list || []).map((item: MenuChildrenProps, index: number) => {
                if (morePos !== null && morePos <= index) return null;
                const icon: any = handIcon(item);
                const arrow: any = handArrow(item);
                const Ele: any = handMenuEle(item.children);
                return (
                    <Popover
                        visible={openChildIndex === index}
                        trigger={'hover'}
                        placement={'bottom-start'}
                        content={MenuItemPopperMemo}
                        overlayClassName={`${$prefixCls}-horizontal-menu-popper`}
                        onVisibleChange={onVisibleChange}
                        key={index}
                    >
                        <Ele
                            onClick={(e: any) => {
                                e.preventDefault();
                                if (!item.children || item.children.length === 0) {
                                    clickMenu(item);
                                }
                            }}
                            onMouseEnter={mouseOverFunc(item, index)}
                            className={handClassItem(item, index)}
                            {...handHref(item.children, item.path, item.href)}
                        >
                            {/* icon */}
                            {icon && <span className="menu-item-icon">{icon}</span>}

                            {/* label */}
                            <span className="menu-item-label">{item.label}</span>
                            {/* 箭头 */}
                            {arrow && <span className="menu-item-arrow">{arrow}</span>}
                        </Ele>
                    </Popover>
                );
            })}
            {/* 更多 */}
            {(() => {
                if (morePos !== null && (list || []).length > morePos) {
                    return (
                        <Popover
                            visible={openChildIndex === morePos}
                            trigger={'hover'}
                            placement={'bottom-start'}
                            content={MenuItemPopperMemo}
                            overlayClassName={`${$prefixCls}-horizontal-menu-popper`}
                            onVisibleChange={onVisibleChange}
                        >
                            <div
                                onMouseEnter={mouseOverFuncMore}
                                className={handClassItemMore()}
                            >
                                {moreCustomize ? (
                                    moreCustomize
                                ) : (
                                    <span className="menu-item-icon">
                                        <More />
                                    </span>
                                )}
                            </div>
                        </Popover>
                    );
                }
            })()}
        </div>
    );
};

export default HorizontalMenu;
