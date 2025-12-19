/**
 * @author linhd
 * @date 2021/8/10 17:54
 * @description 竖向菜单
 */
import React, { FunctionComponent, useState, useEffect, useMemo, useRef, ReactNode, Fragment } from 'react';
import { createPortal } from 'react-dom';
import CollapseBox from '../CollapseBox';
import Down from '@para-ui/icons/Down';
import * as iconList from '@para-ui/icons';
import { MenuListProps, MenuChildrenProps, MenuItemPopoverProps } from './interface';
import { DeepClone, UUID } from '@paraview/lib';
import { $prefixCls } from '../GlobalContext/constant';
import AutoTips from '../AutoTips';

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

// 下拉展开
const VerticalMenuListItem: FunctionComponent<MenuChildrenProps> = (props: MenuChildrenProps) => {
    const {
        label,
        type = 'router',
        path,
        href,
        icon,
        children,
        className,
        level = 1,
        badge,
        selectMenu = '',
        idMenuLast,
        onClickMenu,
        shrinkOthers = true,
        jumpIcon,
        onClickJump
    } = props;
    const [openCom, setOpenCom] = useState<boolean>(false);

    useEffect(() => {
        const selectMenuLast: any[] = idMenuLast[selectMenu]; // 当前选中菜单的 所有上下级 一条线
        if (selectMenuLast && selectMenuLast.indexOf(path) !== -1 && selectMenuLast.length > 1) {
            setOpenCom(true);
        } else {
            // 选中菜单,收起其他展开项
            if (shrinkOthers) setOpenCom(false);
        }
    }, [idMenuLast, selectMenu, path]);

    /** 点击菜单 */
    const clickMenu = (e: any) => {
        if (children && children.length > 0) {
            onClickMenu && onClickMenu(false);
            return setOpenCom(!openCom);
        }
        onClickMenu && onClickMenu(props);
        e.preventDefault();
    };

    /**
     * 处理图标
     * @return {ReactNode}
     */
    const handIcon = () => {
        if (icon) {
            const iconCom = (iconList as any)[icon as any];
            if (iconCom) return <span className="menu-item-icon">{iconCom()}</span>;
            return <span className="menu-item-icon">{icon}</span>;
        }
        //return <Down className="opacity-pos-svg"/>; // 占位
    };

    const clickJumpItem = (e: any) => {
        e.stopPropagation();
        e.preventDefault();
        onClickJump?.(props);
    };

    /**
     * 处理箭头
     * @return {ReactNode}
     */
    const handArrow = () => {
        if (children && children.length > 0) return <Down />;
        if (jumpIcon) return <span className={'jump-icon'} onClick={clickJumpItem}>{jumpIcon}</span>;
        return <Down className="opacity-pos-svg" />; // 占位
    };

    /**
     * 处理数量
     * */
    const handBadge = () => {
        if (badge !== undefined) {
            return (
                <div className={'menu-item-badge'}>
                    <span>{badge}</span>
                </div>
            );
        }
    };

    /**
     * 处理class
     * @return class名
     */
    const handClass = (): string => {
        let str: string = 'vertical-menu-list-item';
        if (openCom) str += ' vertical-menu-list-item-open';
        if (className) str += ` ${className}`;
        const selectMenuLast: any[] = idMenuLast[selectMenu]; // 当前选中菜单的 所有上下级 一条线
        if (selectMenuLast) {
            const index: number = selectMenuLast.indexOf(path);
            if (index !== -1) {
                str += ' vertical-menu-list-item-select'; // 选中
                if (index === selectMenuLast.length - 1) {
                    str += ' vertical-menu-list-item-select-last'; // 最后一项
                }
                if (!openCom) {
                    // 收起且选中
                    str += ' vertical-menu-list-item-select-retract'; // 选中收起转态
                }
            }
        }
        return str;
    };

    /**
     * 处理样式
     */
    const handStyle = () => {
        const json: any = {
            paddingRight: '12px',
            paddingLeft: '0px'
        };
        if (level >= 0) {
            json.paddingLeft = `${(level - 1) * 26 + 12}px`;
        }
        return json;
    };

    // itemMemo
    const ItemMemo = useMemo(() => {
        const Ele: any = handMenuEle(children);
        return (
            <Ele
                onClick={clickMenu}
                className="vertical-menu-list-item-content"
                style={handStyle()}
                {...handHref(children, path, href)}
            >
                {/* icon */}
                {handIcon()}
                {/* label */}
                <div className="menu-item-content">
                    <span className={'menu-item-label'}><AutoTips>{label}</AutoTips></span>
                    {/* badge */}
                    {handBadge()}
                </div>
                {/* 箭头 */}
                <span className="menu-item-arrow">{handArrow()}</span>
            </Ele>
        );
    }, [children, onClickMenu, openCom, level, icon, label, path, href, jumpIcon]);

    // Collapse
    const CollapseMemo = useMemo(() => {
        return (
            <CollapseBox
                in={openCom}
                className="li-collapse"
                timeout="auto"
                unmountOnExit
            >
                {children &&
                    children.length > 0 &&
                    children.map((item: MenuChildrenProps, index: number) => {
                        return (
                            <VerticalMenuListItem
                                key={index}
                                {...item}
                                jumpIcon={jumpIcon || item.jumpIcon}
                                onClickJump={onClickJump}
                                level={level + 1}
                                idMenuLast={idMenuLast}
                                selectMenu={selectMenu}
                                onClickMenu={onClickMenu}
                                shrinkOthers={shrinkOthers}
                            />
                        );
                    })}
            </CollapseBox>
        );
    }, [openCom, children, level, idMenuLast, selectMenu, onClickMenu, shrinkOthers, jumpIcon]);

    return (
        <div className={handClass()}>
            {/* 菜单 */}
            {ItemMemo}
            {/* 下拉 */}
            {CollapseMemo}
        </div>
    );
};

// 弹出菜单
const MenuItemPopper: FunctionComponent<MenuItemPopoverProps> = (props: MenuItemPopoverProps) => {
    const {
        size = 'large',
        open = false,
        anchorEl,
        idMenuLast,
        selectMenu = '',
        onClickMenu,
        list = [],
        onMouseEnter,
        onMouseLeave,
        onMouseEnterBus,
        onMouseLeaveBus,
        level = 1,
        color,
        className,
        jumpIcon,
        onClickJump
    } = props;
    const [openChild, setOpenChild] = useState<boolean>(false); // 是否渲染子级
    const [childPos, setChildPos] = useState<string>(''); // 子级定位元素
    const [childList, setChildList] = useState<MenuListProps[]>([]); // 子级列表
    const [posStyle, setPosStyle] = useState<any>({}); // 定位元素样式
    const [timerJson] = useState<any>({});
    const boxRef: any = useRef<any>(null);

    useEffect(() => {
        return () => {
            clearTimeout(timerJson.leaveBox);
            clearTimeout(timerJson.closeTimer);
            clearTimeout(timerJson.styleTimer);
        };
    }, []);

    useEffect(() => {
        handPosStyle();
    }, [open, anchorEl]);

    /**
     * 设置定位样式
     * */
    const handPosStyle = () => {
        clearTimeout(timerJson.styleTimer);
        timerJson.styleTimer = setTimeout(() => {
            if (anchorEl && open && boxRef.current) {
                // 定位容器
                const anchorElDom: any = document.querySelector(`[data-menu-id=${anchorEl}]`);
                const reactDom: any = anchorElDom.getBoundingClientRect();
                let top = reactDom.top;
                // 不是第一级的弹窗向上偏移
                if (level !== 1) {
                    top = top - 4;
                }
                // 第一级,且只有一级
                if (handTooltip()) {
                    top = top + (props.size === 'small' ? 2 : 4);
                }
                const bodyHeight: number = document.body.clientHeight;
                const selfHeight: number = boxRef.current.clientHeight;
                if (selfHeight + top > bodyHeight) {
                    top = top - (selfHeight + top - bodyHeight) - 20; // 多减20的余量
                }
                if (top < 0) {
                    top = 0;
                }
                setPosStyle({
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    transform: `translate3d(${reactDom.right}px, ${top}px, 0px)`
                });
            }
        });
    };

    /**
     * 判断是否是第一级,且没有子级
     * */
    const handTooltip = () => {
        return false; // 不要tooltip样式

        // 第一层,长度为1,且没有父级,,子级也没有
        /*if (
            level === 1 &&
            list.length === 1 &&
            list[0]._paraui_menu_first &&
            (!list[0].children || list[0].children.length === 0)
        ) {
            return true;
        }
        return false;*/
    };

    /**
     * 处理MenuPopover样式类名
     * @return {string}
     */
    const handPopoverClass = () => {
        let str: string = `${$prefixCls}-vertical-menu-item-popper`;
        if (color) str += ` ${$prefixCls}-vertical-menu-item-popper-${color}`;
        if (size) str += ` ${$prefixCls}-vertical-menu-item-popper-${size}`;
        if (color === 'deep') str += ` ${$prefixCls}-scrollbar-small-deep`;
        else str += ` ${$prefixCls}-scrollbar-small`;
        // 第一级,且只有一项
        if (handTooltip()) {
            str += ` ${$prefixCls}-vertical-menu-item-popper-tooltip`;
        }
        if (jumpIcon) {
            str += ` ${$prefixCls}-vertical-menu-item-popper-jump-icon`;
        }
        if (className) str += ` ${className}`;
        return str;
    };

    /**
     * 处理子菜单项class
     * @param item {MenuChildrenProps} 子菜单详情
     * @return {string}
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
     * 处理图标
     * @param icon 图标信息
     * @return {ReactNode}
     */
    const handIcon = (icon: any) => {
        if (icon) {
            const iconCom = (iconList as any)[icon as any];
            if (iconCom) return <span className="menu-item-icon">{iconCom()}</span>;
            return <span className="menu-item-icon">{icon}</span>;
        }
        //return <Down className="opacity-pos-svg"/>; // 占位
    };

    const clickJumpItem = (item: MenuChildrenProps) => (e: any) => {
        e.stopPropagation();
        e.preventDefault();
        onClickJump?.(item);
    };

    /**
     * 处理箭头
     * @param children 详细
     * @return {ReactNode}
     */
    const handArrow = (children: any, item: MenuChildrenProps) => {
        if (children && children.length > 0) return <Down />;
        if (jumpIcon) return <span className={'jump-icon'} onClick={clickJumpItem(item)}>{jumpIcon}</span>;
        return <Down className="opacity-pos-svg" />; // 占位
    };

    /**
     * 处理数量
     * */
    const handBadge = (item: MenuChildrenProps) => {
        if (item.badge !== undefined && !handTooltip()) {
            return (
                <div className={'menu-item-badge'}>
                    <span>{item.badge}</span>
                </div>
            );
        }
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
    };

    /**
     * 鼠标移入大容器
     * */
    const onMouseEnterBox = () => {
        if (handTooltip()) return;
        if (level == 1) {
            // 关闭收缩按钮移出事件
            onMouseEnter && onMouseEnter();
        } else {
            onMouseEnterBus && onMouseEnterBus();
        }
    };

    /**
     * 鼠标移出大容器
     * */
    const onMouseLeaveBox = () => {
        if (handTooltip()) return;
        clearTimeout(timerJson.leaveBox);
        timerJson.leaveBox = setTimeout(() => {
            if (level === 1) {
                onMouseLeave && onMouseLeave();
            } else {
                onMouseLeaveBus && onMouseLeaveBus();
            }
        }, 50);
    };

    /**
     * 移入事件 传递 给子级
     * 用来通知上级
     * */
    const onMouseEnterBusCom = () => {
        // 移入子级的大容器里面, 需要通知上级不关闭容器, 清楚关闭定时器
        clearTimeout(timerJson.leaveBox);
    };

    /**
     * 移出事件 传递 给子级
     * 用来通知上级
     * */
    const onMouseLeaveBusCom = () => {
        setOpenChild(false);
        setChildPos('');
        setChildList([]);
        onMouseLeave && onMouseLeave();
    };

    /**
     * 移入子级
     * @param item {MenuChildrenProps} 移入当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const onMouseEnterChildCom = (item: MenuChildrenProps) => (e: any) => {
        handClassItemHover(e.target);
        setOpenChild(false);
        clearTimeout(timerJson.closeTimer);
        timerJson.closeTimer = setTimeout(() => {
            const childListHand = item.children || [];
            if (childListHand.length > 0) {
                setOpenChild(true);
                setChildPos(e.target.getAttribute('data-menu-id'));
                setChildList(item.children || []);
            } else {
                setOpenChild(false);
                setChildPos('');
                setChildList([]);
            }
        });
    };

    /**
     * 移出子级
     * @param item {MenuChildrenProps} 移入当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const onMouseLeaveChildCom = (item: MenuChildrenProps) => (e: any) => {
        //console.log('移出子级')
    };

    /**
     * 处理移入的class
     * */
    const handClassItemHover = (target: any) => {
        if (boxRef) {
            const boxDom: any = boxRef.current;
            const hoverDom: any = boxDom.querySelector('.menu-item-popper-content-item-hover');
            if (hoverDom) {
                hoverDom.classList.remove('menu-item-popper-content-item-hover');
            }
        }
        if (target) {
            target.classList.add('menu-item-popper-content-item-hover');
        }
    };

    /** 内容 */
    const ContentMemo = useMemo(() => {
        return (
            <div
                className="menu-item-popper-content"
                onMouseEnter={onMouseEnterBox}
                onMouseLeave={onMouseLeaveBox}
                ref={boxRef}
            >
                {list.map((item: MenuChildrenProps, index: number) => {
                    const Ele: any = handMenuEle(item.children);
                    return (
                        <div
                            className={handItemClass(item)}
                            key={index}
                            onMouseEnter={onMouseEnterChildCom(item)}
                            onMouseLeave={onMouseLeaveChildCom(item)}
                        >
                            <Ele
                                className="menu-item-popper-content-item-content"
                                data-menu-id={item._paraui_menu_id}
                                onClick={clickMenu(item)}
                                {...handHref(item.children, item.path, item.href)}
                            >
                                {handIcon(item.icon)}
                                <div className="menu-item-content">
                                    <span className={'menu-item-label'}><AutoTips>{item.label}</AutoTips></span>
                                    {handBadge(item)}
                                </div>
                                <span className="menu-item-arrow">{handArrow(item.children, item)}</span>
                            </Ele>
                        </div>
                    );
                })}
            </div>
        );
    }, [list, onClickMenu, idMenuLast, selectMenu, onClickMenu, onMouseEnter, onMouseLeave, level, onClickJump, jumpIcon]);

    // 计算定位
    const MenuPopover = () => {
        return (
            <div
                className={handPopoverClass()}
                style={posStyle}
            >
                {ContentMemo}
            </div>
        );
    };

    const MenuPortalMemo = useMemo(() => {
        return <>{createPortal(<MenuPopover />, document.getElementsByTagName('body')[0])}</>;
    }, [
        posStyle,
        list,
        onClickMenu,
        idMenuLast,
        selectMenu,
        onClickMenu,
        onMouseEnter,
        onMouseLeave,
        level,
        className,
        color,
        size,
        onClickJump,
        jumpIcon
    ]);

    return (
        <>
            {MenuPortalMemo}
            {/* 子级 */}
            {openChild && (
                <MenuItemPopper
                    size={size}
                    open={openChild}
                    anchorEl={childPos}
                    list={childList}
                    idMenuLast={idMenuLast}
                    selectMenu={selectMenu}
                    onClickMenu={onClickMenu}
                    onMouseEnter={onMouseEnter}
                    onMouseLeave={onMouseLeave}
                    onMouseEnterBus={onMouseEnterBusCom}
                    onMouseLeaveBus={onMouseLeaveBusCom}
                    color={color}
                    level={level + 1}
                    jumpIcon={jumpIcon}
                    onClickJump={onClickJump}
                />
            )}
        </>
    );
};

/**
 * 提取坐标数字
 * @param transform {string}
 * @return {number}
 */
const getTransformY = (transform: string): number => {
    if (!transform) return 0;
    try {
        const transformY: any = transform.match(/translate3d\((.*)px, (.*)px, (.*)px\)/);
        return Number(transformY && transformY[2]);
    } catch (e) {
    }
    return 0;
};

/** 上下箭头 */
export type FlipDisable = { prev: boolean; next: boolean };

export const VerticalMenuList: FunctionComponent<MenuListProps> = (props: MenuListProps) => {
    const {
        list,
        expansion = true,
        selectMenu = '',
        onClickMenu,
        className,
        shrinkOthers = true,
        size = 'large',
        jumpIcon,
        onClickJump,
        color
    } = props;
    // const classes: any = useStyles(props);
    const [listCom, setListCom] = useState<MenuChildrenProps[]>([]); // 菜单数据
    const [openChild, setOpenChild] = useState<boolean>(false); // 侧边展开子菜单
    const [openChildIndex, setOpenChildIndex] = useState<number | null>(null); // 侧边菜单第几项
    const [childPos, setChildPos] = useState<string>(''); // 侧边子菜单定位
    const [childList, setChildList] = useState<MenuListProps[]>([]); // 侧边子菜单数据
    const [selectMenuCom, setSelectMenuCom] = useState<string>(''); // 当前选中菜单id
    //const [jsonMenu, setJsonMenu] = useState<any>({}); // 菜单map
    const [idMenuLast, setIdMenuLast] = useState<any>({}); // 最后一级菜单所有层级id
    const [flipDisable, setFlipDisable] = useState<FlipDisable>({ prev: false, next: false });
    const [timerJson] = useState<any>({});
    const listRef: any = React.useRef();

    useEffect(() => {
        return () => {
            // 防止组件销毁设置元素报错
            clearTimeout(timerJson.arrowTimer);
            clearTimeout(timerJson.leaveTimer);
            clearTimeout(timerJson.enterTimer);
        };
    }, []);

    useEffect(() => {
        // 浅拷贝一层,防止数据外部使用用了同一份数据,导致收缩的时候定位错误
        const listArr = list || [];
        const arr: MenuChildrenProps[] = [];
        for (let i = 0, l = listArr.length; i < l; i++) {
            const item: MenuChildrenProps = listArr[i];
            arr.push({ ...item });
        }
        handList(arr);
    }, [list]);

    useEffect(() => {
        isShowArrow();
    }, [listCom]);

    useEffect(() => {
        if (selectMenu !== selectMenuCom) setSelectMenuCom(selectMenu);
        isShowArrow();
    }, [selectMenu]);

    /** 初始化判断是否显示箭头 */
    const isShowArrow = () => {
        clearTimeout(timerJson.arrowTimer);
        timerJson.arrowTimer = setTimeout(() => {
            const { min, max } = getLimit();
            const y: number = getTransformY(listRef.current.style.transform);
            setFlipDisable({ prev: y !== min, next: y > max });
        }, 300);
    };

    /**
     * 鼠标滚动应用列表
     * @param e 元素
     */
    const handleScroll = (e: any) => {
        listRef.current.style.transition = 'none';
        const { deltaY } = e;
        let y: number = getTransformY(listRef.current.style.transform);
        y -= deltaY;
        setTransform(y);
    };

    /**
     * 翻页点击
     * @param type {'prev' | 'next'} 点击类型
     */
    const flip = (type: 'prev' | 'next') => () => {
        const height = 100;
        let y: number = getTransformY(listRef.current.style.transform);
        switch (type) {
            case 'next':
                y -= height;
                break;
            case 'prev':
                y += height;
                break;
        }
        setTransform(y);
    };

    /**
     * 设置上下平移
     * @param y {number} 滚动距离
     */
    const setTransform = (y: number) => {
        const { min, max } = getLimit();
        if (y > min) y = min;
        if (y < max) y = max;
        setFlipDisable({ prev: y !== min, next: y > max });
        listRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
        listRef.current.style.transition = 'all .3s';
    };

    /**
     * 返回滚动限制
     * @return {object} 滚动限制
     */
    const getLimit = () => {
        const parentHeight = listRef.current.parentNode.getBoundingClientRect().height;
        const min = 0;
        let max = -(listRef.current.getBoundingClientRect().height - parentHeight);
        if (parentHeight > listRef.current.getBoundingClientRect().height) {
            max = 0;
        }
        return { min, max };
    };

    /**
     * 处理菜单数据
     * @param dataArr {MenuChildrenProps} 菜单数据
     */
    const handList = (dataArr: MenuChildrenProps[]) => {
        const json: any = {};
        const idMap: any = {}; // 所有id,层级map
        const idMapLast: any = {}; // 最后一层菜单,层级map
        const recurrenceFunc = (daraChildArr: MenuChildrenProps[], parent?: any) => {
            for (let i = 0, l = daraChildArr.length; i < l; i++) {
                const item: any = daraChildArr[i];
                const path: string = item.path;
                item._paraui_menu_id = `_paraui_menu_id_${UUID()}`; // 设置唯一id
                json[path] = item;
                if (parent) {
                    const idList: any = DeepClone(idMap[parent.path] || []);
                    idList.push(path);
                    idMap[path] = [...idList];
                } else {
                    // 不存在parent,第一级
                    idMap[path] = [path];
                    item._paraui_menu_first = true;
                }
                if (item.children && item.children.length > 0) {
                    recurrenceFunc(item.children, item);
                } else {
                    // 不存在children,为点击菜单选项
                    idMapLast[path] = idMap[path];
                }
            }
        };
        recurrenceFunc(dataArr);
        setIdMenuLast(idMapLast);
        setListCom(dataArr);
    };

    /**
     * 鼠标移入收缩
     * @param item {MenuChildrenProps} 移入当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const mouseEnterShrinkFunc = (item: MenuChildrenProps, index: number) => (e: any) => {
        setOpenChild(false);
        clearTimeout(timerJson.enterTimer);
        timerJson.enterTimer = setTimeout(() => {
            clearTimeout(timerJson.leaveTimer);
            let childListHand: MenuListProps[] = [item];
            if (item.children && item.children.length > 0) {
                childListHand = item.children;
            }
            setOpenChildIndex(index);
            setChildPos(e.target.getAttribute('data-menu-id'));
            setChildList(childListHand);
            setOpenChild(true);
        });
    };

    /**
     * 鼠标移出收缩
     * @param item {MenuChildrenProps} 移出当前项参数
     * @param e 当前元素
     */
    const mouseLeaveShrinkFunc = (item: MenuChildrenProps) => (e: any) => {
        leaveFunc();
    };

    /** 移出事件 */
    const leaveFunc = () => {
        clearTimeout(timerJson.leaveTimer);
        timerJson.leaveTimer = setTimeout(() => {
            closeShrink();
        }, 50);
    };

    /** 移入子菜单 */
    const onMouseEnterChild = () => {
        clearTimeout(timerJson.leaveTimer);
    };

    /** 移出子菜单 */
    const onMouseLeaveChild = () => {
        leaveFunc();
    };

    /**
     * 关闭收缩弹窗
     * */
    const closeShrink = () => {
        setOpenChild(false);
        setChildPos('');
        setChildList([]);
        setOpenChildIndex(null);
    };

    /**
     * 处理图标
     * @param item {MenuChildrenProps} 当前项参数
     * @return {ReactNode}
     */
    const handShrink = (item: MenuChildrenProps) => {
        const { icon, label } = item;
        if (icon) {
            const iconCom = (iconList as any)[icon as any];
            if (iconCom) return iconCom();
            return icon;
        }
        if (typeof label === 'string') {
            return label[0];
        } else {
            return label;
        }
    };

    /**
     * 处理数量
     * */
    const handBadge = (item: MenuChildrenProps) => {
        if (item.badge !== undefined) {
            return (
                <div className={'menu-item-shrink-badge'}>
                    <span>{item.badge}</span>
                </div>
            );
        }
    };

    /**
     * 点击收缩菜单时候的按钮
     * */
    const clickShrinkMenu = (item: MenuChildrenProps) => (e: any) => {
        if (!item.children || item.children.length === 0) {
            const handItem = { ...item };
            delete handItem._paraui_menu_id;
            onClickMenu && onClickMenu(handItem);
        }
        e.preventDefault();
    };

    /**
     * 点击菜单
     * @param item {MenuChildrenProps | false} 当前项参数
     */
    const clickMenu = (item: MenuChildrenProps | false) => {
        if (item === false) {
            return isShowArrow();
        }
        closeShrink();
        const handItem = { ...item };
        delete handItem._paraui_menu_id;
        onClickMenu && onClickMenu(handItem);
    };

    /**
     * 处理收缩菜单class
     * @param item {MenuChildrenProps} 当前项参数
     * @param index {number} 下标
     * @return {string} 返回图标元素
     */
    const handShrinkClass = (item: MenuChildrenProps, index: number) => {
        let str: string = 'vertical-menu-list-item-shrink';
        const selectMenuLast: any[] = idMenuLast[selectMenuCom]; // 当前选中菜单的 所有上下级 一条线
        if (selectMenuLast && selectMenuLast.indexOf(item.path) !== -1) str += ' vertical-menu-list-item-shrink-select';
        if (openChildIndex === index) str += ' vertical-menu-list-item-shrink-hover';
        return str;
    };

    /**
     * 处理class
     * @return {string} class名
     */
    const handClass = (): string => {
        let str: string = 'vertical-menu-list';
        if (className) str += ` ${className}`;
        return str;
    };

    /** 展开memo */
    const ExpansionMemo = useMemo(() => {
        if (expansion) {
            return listCom.map((item: MenuChildrenProps, index: number) => {
                return (
                    <VerticalMenuListItem
                        {...item}
                        key={index}
                        level={1}
                        jumpIcon={item.jumpIcon || jumpIcon}
                        onClickJump={item.onClickJump || onClickJump}
                        idMenuLast={idMenuLast}
                        selectMenu={selectMenuCom}
                        onClickMenu={clickMenu}
                        shrinkOthers={shrinkOthers}
                    />
                );
            });
        }
    }, [expansion, listCom, idMenuLast, selectMenuCom, onClickMenu, shrinkOthers, jumpIcon, onClickJump]);

    /** 收缩memo */
    const ShrinkMemo = useMemo(() => {
        if (expansion) return null;
        return listCom.map((item: MenuChildrenProps, index: number) => {
            const Ele: any = handMenuEle(item.children);
            return (
                <Ele
                    className={handShrinkClass(item, index)}
                    onMouseEnter={mouseEnterShrinkFunc(item, index)}
                    onMouseLeave={mouseLeaveShrinkFunc(item)}
                    key={index}
                    data-menu-id={item._paraui_menu_id}
                    onClick={clickShrinkMenu(item)}
                    {...handHref(item.children, item.path, item.href)}
                >
                    <span className={'vertical-menu-list-item-shrink-content'}>
                        {handShrink(item)}
                        {handBadge(item)}
                    </span>
                </Ele>
            );
        });
    }, [expansion, listCom, idMenuLast, selectMenuCom, openChildIndex]);

    /** 向上翻页 */
    const PrevScroll = useMemo(() => {
        return (
            <>
                {flipDisable.prev && (
                    <div className="scroll-top">
                        <span onClick={flip('prev')}>
                            <Down />
                        </span>
                    </div>
                )}
            </>
        );
    }, [flipDisable]);

    /** 向下翻页 */
    const NextScroll = useMemo(() => {
        return (
            <>
                {flipDisable.next && (
                    <div className="scroll-bottom">
                        <span onClick={flip('next')}>
                            <Down />
                        </span>
                    </div>
                )}
            </>
        );
    }, [flipDisable]);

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
                        onMouseEnter={onMouseEnterChild}
                        onMouseLeave={onMouseLeaveChild}
                        color={color}
                        level={1}
                        size={size}
                        jumpIcon={jumpIcon}
                        onClickJump={onClickJump}
                    />
                )}
            </>
        );
    }, [openChild, childPos, childList, idMenuLast, selectMenuCom, onClickMenu, timerJson, color, size, jumpIcon, onClickJump]);

    return (
        <>
            <div
                className={handClass()}
                onWheel={(e: any) => handleScroll(e)}
            >
                {/* 向上翻页 */}
                {PrevScroll}
                {/* 内容 */}
                <div className="vertical-menu-list-box">
                    <div
                        className="vertical-menu-list-box-srcoll"
                        ref={listRef}
                    >
                        {/* 下拉展开 */}
                        {ExpansionMemo}
                        {/* 收缩 */}
                        {ShrinkMemo}
                    </div>
                </div>
                {/* 向下翻页 */}
                {NextScroll}
            </div>
            {/* 收缩弹出菜单 */}
            {MenuItemPopperMemo}
        </>
    );
};

export default VerticalMenuList;
