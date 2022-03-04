/**
 * @author linhd
 * @date 2021/8/10 17:54
 * @description 竖向菜单
 */
import React, {FunctionComponent, useState, useEffect, useMemo, useCallback} from 'react';
import {createPortal} from 'react-dom';
import {
    Collapse,
    Popper,
} from '@material-ui/core';
import Down from '@para-ui/icons/Down';
import * as iconList from "@para-ui/icons";
import {MenuListProps, MenuChildrenProps, MenuItemPopoverProps} from './interface';
import {DeepClone} from '@paraview/lib';

// 下拉展开
const VerticalMenuListItem: FunctionComponent<MenuChildrenProps> = (props: MenuChildrenProps) => {
    const {
        label,
        type = 'router',
        path,
        icon,
        children,
        className,
        level = 1,
        selectMenu = '',
        idMenuLast,
        onClickMenu,
        shrinkOthers = true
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
    }, [idMenuLast, selectMenu, path])

    /** 点击菜单 */
    const clickMenu = () => {
        if (children && children.length > 0) {
            onClickMenu && onClickMenu(false);
            return setOpenCom(!openCom);
        }
        onClickMenu && onClickMenu(props);
    }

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
    }

    /**
     * 处理箭头
     * @return {ReactNode}
     */
    const handArrow = () => {
        if (children && children.length > 0) return <Down />;
        return <Down className="opacity-pos-svg" />; // 占位
    }

    /**
     * 处理class
     * @return class名
     */
    const handClass = (): string => {
        let str: string = 'vertical-menu-list-item';
        if (openCom) str += ' vertical-menu-list-item-open';
        if (className) str += ' ' + className;
        const selectMenuLast: any[] = idMenuLast[selectMenu]; // 当前选中菜单的 所有上下级 一条线
        if (selectMenuLast) {
            const index: number = selectMenuLast.indexOf(path);
            if (index !== -1) {
                str += ' vertical-menu-list-item-select'; // 选中
                if (index === selectMenuLast.length - 1) {
                    str += ' vertical-menu-list-item-select-last'; // 最后一项
                }
                if (!openCom) { // 收起且选中
                    str += ' vertical-menu-list-item-select-retract'; // 选中收起转态
                }
            }
        }
        return str;
    }

    /**
     * 处理样式
     */
    const handStyle = () => {
        const json: any = {
            paddingRight: '12px'
        };
        if (level >= 0) {
            json.paddingLeft = (level - 1) * 36 + 16 + 'px'
        } else {
            json.paddingLeft = '16px';
        }
        return json;
    }

    // itemMemo
    const ItemMemo = useMemo(() => {
        return <div
            onClick={clickMenu}
            className="vertical-menu-list-item-content"
            style={handStyle()}
        >
            {/* icon */}
            {handIcon()}
            {/* label */}
            <span className="menu-item-label">{label}</span>
            {/* 箭头 */}
            <span className="menu-item-arrow">
                {handArrow()}
            </span>
        </div>
    }, [children, onClickMenu, openCom, level, icon, label])

    // Collapse
    const CollapseMemo = useMemo(() => {
        return <Collapse in={openCom} className="li-collapse" timeout="auto">
            {
                children && children.length > 0 && children.map((item: MenuChildrenProps, index: number) => {
                    return <VerticalMenuListItem
                        key={index}
                        {...item}
                        level={level + 1}
                        idMenuLast={idMenuLast}
                        selectMenu={selectMenu}
                        onClickMenu={onClickMenu}
                        shrinkOthers={shrinkOthers}
                    />
                })
            }
        </Collapse>
    }, [openCom, children, level, idMenuLast, selectMenu, onClickMenu, shrinkOthers])

    return (
        <div className={handClass()}>
            {/* 菜单 */}
            {ItemMemo}
            {/* 下拉 */}
            {CollapseMemo}
        </div>
    )
}

// 弹出菜单
const MenuItemPopper: FunctionComponent<MenuItemPopoverProps> = (props: MenuItemPopoverProps) => {
    const {
        open = false,
        anchorEl,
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
        }
    }, [])

    // 向上查找父节点
    /*const findParentNode = (target: any) => {
        const findFunc = (targetNode: any): any => {
            const classNameStr: any = targetNode.className;
            if (classNameStr && typeof classNameStr === 'string' && classNameStr.indexOf('menu-item-popper-content-item-content') === -1) {
                if (!targetNode.parentNode) return target; // 没找到,返回原始目标
                return findFunc(targetNode.parentNode);
            }
            return targetNode;
        }
        const targetHand: any = findFunc(target);
        return targetHand;
    }*/

    /**
     * 移入
     * @param item {MenuChildrenProps} 移入当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const mouseEnterItem = (item: MenuChildrenProps, index: number) => (e: any) => {
        // 防止火狐浏览器一直重绘,死循环,不触发点击事件了
        if (timerJson.lastItem && timerJson.lastItem.path === item.path) {
            return;
        }
        timerJson.lastItem = item;
        e.stopPropagation();
        e.cancelBubble = true;
        ((event: any) => {
            clearTimeout(timerJson.leaveTimer);
            timerJson.leaveTimer = setTimeout(() => {
                if (level === 1) onMouseEnter && onMouseEnter();
                let childListHand: MenuListProps[] = [item];
                if (item.children && item.children.length > 0) {
                    childListHand = item.children;
                }
                //const target: any = findParentNode(event.target);
                const target: any = event.target;
                setChildPos(target);
                setChildList(childListHand);
                setOpenChild(index);
            })
        })(e)
    }

    /**
     * 移出
     * @param item {MenuChildrenProps} 移入当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const MouseLeaveItem = (item: MenuChildrenProps, index: number) => (e: any) => {
        e.stopPropagation();
        e.cancelBubble = true;
        clearTimeout(timerJson.leaveTimer);
        timerJson.leaveTimer = setTimeout(() => {
            //if (level === 1) onMouseLeave && onMouseLeave();
            onMouseLeave && onMouseLeave();
            setOpenChild(null);
            setChildPos(null);
            setChildList([]);
        })
    }

    /**
     * 点击菜单
     * @param item {MenuChildrenProps} 当前项参数
     * @param e 当前元素
     */
    const clickMenu = (item: MenuChildrenProps) => (e: any) => {
        if (item.children && item.children.length > 0) return;
        onClickMenu && onClickMenu(item);
        onMouseLeave && onMouseLeave();
    }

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
    }

    /**
     * 处理箭头
     * @param children 详细
     * @return {ReactNode}
     */
    const handArrow = (children: any) => {
        if (children && children.length > 0) return <Down />;
        return <Down className="opacity-pos-svg" />; // 占位
    }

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
    }

    /**
     * 处理MenuPopover样式类名
     * @return {string}
     */
    const handPopoverClass = () => {
        let str: string = 'vertical-menu-item-popper';
        if (className) str += ' ' + className;
        return str;
    }

    /**
     * 子菜单
     * @param item {MenuChildrenProps} 当前项参数
     * @param index {number} 下标
     * @return {ReactNode} 节点内容
     */
    const ChildMenu = useCallback((item: MenuChildrenProps, index: number) => {
        return <>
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
    }, [openChild, childPos, childList, idMenuLast, selectMenu, onClickMenu, onMouseEnter, onMouseLeave, level])

    /** 内容 */
    const ContentMemo = useMemo(() => {
        return <div
            className="menu-item-popper-content">
            {
                list.map((item: MenuChildrenProps, index: number) => {
                    return (
                        <div
                            className={handItemClass(item)}
                            onMouseLeave={MouseLeaveItem(item, index)}
                            onMouseEnter={mouseEnterItem(item, index)}
                            key={index}
                        >
                            <div
                                className="menu-item-popper-content-item-content"
                                onClick={clickMenu(item)}
                            >
                                {handIcon(item.icon)}
                                <span className="menu-item-label">{item.label}</span>
                                <span className="menu-item-arrow">{handArrow(item.children)}</span>
                                {/* 子菜单 */}
                                {ChildMenu(item, index)}
                            </div>
                        </div>
                    )
                })
            }
        </div>
    }, [list, onClickMenu, openChild, childPos, childList, idMenuLast, selectMenu, onClickMenu, onMouseEnter, onMouseLeave, level])

    /** 内容 */
    const MenuPopover = () => {
        if (level !== 1) return <div className={handPopoverClass()}>
            {ContentMemo}
        </div>
        return (
            <Popper
                open={open}
                anchorEl={anchorEl}
                disablePortal
                placement="right-start"
                className={handPopoverClass()}
            >
                {ContentMemo}
            </Popper>
        )
    }

    return (
        <>
            {level === 1 ? createPortal(<MenuPopover />, document.getElementsByTagName('body')[0]) : <MenuPopover />}
        </>
    )
}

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
}

/** 上下箭头 */
export type FlipDisable = { prev: boolean, next: boolean };

export const VerticalMenuList: FunctionComponent<MenuListProps> = (props: MenuListProps) => {
    const {
        list = [],
        expansion = true,
        selectMenu = '',
        onClickMenu,
        className,
        shrinkOthers = true,
        color
    } = props;
    // const classes: any = useStyles(props);
    const [openChild, setOpenChild] = useState<boolean>(false); // 侧边展开子菜单
    const [openChildIndex, setOpenChildIndex] = useState<number | null>(null); // 侧边菜单第几项
    const [childPos, setChildPos] = useState<any>(null); // 侧边子菜单定位
    const [childList, setChildList] = useState<MenuListProps[]>([]); // 侧边子菜单数据
    const [selectMenuCom, setSelectMenuCom] = useState<string>(""); // 当前选中菜单id
    //const [jsonMenu, setJsonMenu] = useState<any>({}); // 菜单map
    const [idMenuLast, setIdMenuLast] = useState<any>({}); // 最后一级菜单所有层级id
    const [flipDisable, setFlipDisable] = useState<FlipDisable>({prev: false, next: false});
    const [timerJson] = useState<any>({});
    const listRef: any = React.useRef();

    useEffect(() => {
        if (selectMenu !== selectMenuCom) setSelectMenuCom(selectMenu);
        isShowArrow();
    }, [selectMenu])

    useEffect(() => {
        handList(list);
        isShowArrow();
        return () => {
            // 防止组件销毁设置元素报错
            clearTimeout(timerJson.arrowTimer);
            clearTimeout(timerJson.leaveTimer);
        }
    }, [list])

    /** 初始化判断是否显示箭头 */
    const isShowArrow = () => {
        clearTimeout(timerJson.arrowTimer);
        timerJson.arrowTimer = setTimeout(() => {
            const {min, max} = getLimit();
            let y: number = getTransformY(listRef.current.style.transform);
            setFlipDisable({prev: y !== min, next: y > max});
        }, 300)
    }

    /**
     * 鼠标滚动应用列表
     * @param e 元素
     */
    const handleScroll = (e: any) => {
        const {deltaY} = e;
        let y: number = getTransformY(listRef.current.style.transform);
        y -= deltaY;
        setTransform(y);
    }

    /**
     * 翻页点击
     * @param type {'prev' | 'next'} 点击类型
     */
    const flip = (type: 'prev' | 'next') => () => {
        const height = 100;
        let y: number = getTransformY(listRef.current.style.transform);
        switch (type) {
            case "next":
                y -= height;
                break;
            case "prev":
                y += height;
                break;
        }
        setTransform(y);
    }

    /**
     * 设置上下平移
     * @param y {number} 滚动距离
     */
    const setTransform = (y: number) => {
        const {min, max} = getLimit();
        if (y > min) y = min;
        if (y < max) y = max;
        setFlipDisable({prev: y !== min, next: y > max});
        listRef.current.style.transform = `translate3d(0, ${y}px, 0)`;
    }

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
        return {min, max};
    }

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
                json[path] = item;
                if (parent) {
                    const idList: any = DeepClone(idMap[parent.path] || []);
                    idList.push(path);
                    idMap[path] = [...idList];
                } else {
                    // 不存在parent,第一级
                    idMap[path] = [path];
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
        //setJsonMenu(json);
        setIdMenuLast(idMapLast);
    }

    /**
     * 鼠标移入
     * @param item {MenuChildrenProps} 移入当前项参数
     * @param index {number} 移入当前项下标
     * @param e 当前元素
     */
    const mouseEnterFunc = (item: MenuChildrenProps, index: number) => (e: any) => {
        clearTimeout(timerJson.leaveTimer);
        let childListHand: MenuListProps[] = [item];
        if (item.children && item.children.length > 0) {
            childListHand = item.children;
        }
        setOpenChildIndex(index);
        setChildPos(e.target);
        setChildList(childListHand);
        setOpenChild(true);
    }

    /**
     * 鼠标移出
     * @param item {MenuChildrenProps} 移出当前项参数
     * @param e 当前元素
     */
    const mouseLeaveFunc = (item: MenuChildrenProps) => (e: any) => {
        clearTimeout(timerJson.leaveTimer);
        timerJson.leaveTimer = setTimeout(() => {
            leaveFunc();
        }, 100)
    }

    /** 移出事件 */
    const leaveFunc = () => {
        setOpenChild(false);
        setChildPos(null);
        setChildList([]);
        setOpenChildIndex(null);
    }

    /** 移入子菜单 */
    const onMouseEnterChild = () => {
        clearTimeout(timerJson.leaveTimer);
    }

    /** 移出子菜单 */
    const onMouseLeaveChild = () => {
        leaveFunc();
    }

    /**
     * 处理图标
     * @param item {MenuChildrenProps} 当前项参数
     * @return {ReactNode}
     */
    const handShrink = (item: MenuChildrenProps) => {
        const {
            icon,
            label
        } = item;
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
    }

    /**
     * 点击菜单
     * @param item {MenuChildrenProps | false} 当前项参数
     */
    const clickMenu = (item: MenuChildrenProps | false) => {
        if (item === false) {
            return isShowArrow();
        }
        onClickMenu && onClickMenu(item);
    }

    /**
     * 处理收缩菜单class
     * @param item {MenuChildrenProps} 当前项参数
     * @param index {number} 下标
     * @return {string} 返回图标元素
     */
    const handShrinkClass = (item: MenuChildrenProps, index: number) => {
        let str: string = 'vertical-menu-list-item-shrink'
        const selectMenuLast: any[] = idMenuLast[selectMenuCom]; // 当前选中菜单的 所有上下级 一条线
        if (selectMenuLast && selectMenuLast.indexOf(item.path) !== -1) str += ' vertical-menu-list-item-shrink-select';
        if (openChildIndex === index) str += ' vertical-menu-list-item-shrink-hover';
        return str;
    }

    /**
     * 处理class
     * @return {string} class名
     */
    const handClass = (): string => {
        let str: string = 'paraui-vertical-menu-list vertical-menu-list';
        if (className) str += ' ' + className;
        return str;
    }

    /** 展开memo */
    const ExpansionMemo = useMemo(() => {
        if (expansion) {
            return list.map((item: MenuChildrenProps, index: number) => {
                return <VerticalMenuListItem
                    {...item}
                    key={index}
                    level={1}
                    idMenuLast={idMenuLast}
                    selectMenu={selectMenuCom}
                    onClickMenu={clickMenu}
                    shrinkOthers={shrinkOthers}
                />
            });
        }
    }, [expansion, list, idMenuLast, selectMenuCom, onClickMenu, shrinkOthers])

    /** 收缩memo */
    const ShrinkMemo = useMemo(() => {
        if (expansion) return null;
        return list.map((item: MenuChildrenProps, index: number) => {
            return (
                <div
                    className={handShrinkClass(item, index)}
                    onMouseEnter={mouseEnterFunc(item, index)}
                    onMouseLeave={mouseLeaveFunc(item)}
                    key={index}
                >
                    <span>{handShrink(item)}</span>
                </div>
            )
        })
    }, [expansion, list, idMenuLast, selectMenuCom, openChildIndex])

    /** 向上翻页 */
    const PrevScroll = useMemo(() => {
        return <>
            {
                flipDisable.prev && (
                    <span className="scroll-top">
                        <Down onClick={flip('prev')} />
                    </span>
                )
            }
        </>
    }, [flipDisable])

    /** 向下翻页 */
    const NextScroll = useMemo(() => {
        return <>
            {
                flipDisable.next && (
                    <span className="scroll-bottom">
                        <Down onClick={flip('next')} />
                    </span>
                )
            }
        </>
    }, [flipDisable])

    /** 收缩弹出框菜单 */
    const MenuItemPopperMemo = useMemo(() => {
        const handClassPopper = () => {
            let str: string = 'paraui-vertical-menu-item-popper';
            if (color) str += ' paraui-vertical-menu-item-popper-' + color;
            return str;
        }

        return <>
            {
                openChild && <MenuItemPopper
                    open={openChild}
                    anchorEl={childPos}
                    list={childList}
                    idMenuLast={idMenuLast}
                    selectMenu={selectMenuCom}
                    onClickMenu={clickMenu}
                    onMouseEnter={onMouseEnterChild}
                    onMouseLeave={onMouseLeaveChild}
                    className={handClassPopper()}
                    level={1}
                />
            }
        </>
    }, [openChild, childPos, childList, idMenuLast, selectMenuCom, onClickMenu, timerJson, color])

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
                    <div className="vertical-menu-list-box-srcoll" ref={listRef}>
                        {/* 下拉展开 */}
                        {
                            ExpansionMemo
                        }
                        {/* 收缩 */}
                        {
                            ShrinkMemo
                        }
                    </div>
                </div>
                {/* 向下翻页 */}
                {NextScroll}
            </div>
            {/* 收缩弹出菜单 */}
            {MenuItemPopperMemo}
        </>
    );
}

export default VerticalMenuList;
