/**
 * @author linhd
 * @date 2021/8/10 16:58
 * @description 竖向菜单list
 */
import React, {FunctionComponent, useState, useEffect, useMemo} from 'react';
import Logo from './logo';
import VerticalMenuList from './verticalMenuList';
import FooterExpansion from './footerExpansion';
import {MenuProps} from './interface';
import './index.scss'

export const Menu: FunctionComponent<MenuProps> = (props: MenuProps) => {
    const {
        color = 'deep',
        logoProps,
        menuListProps,
        expansion = true,
        onClickExpansion,
        selectMenu,
        onClickMenu,
        className,
        style,
        shrinkOthers = true,
        footerExpansionProps,
        showExpansion = true
    } = props;
    const [expansionCom, setExpansionCom] = useState<boolean>(true);

    useEffect(() => {
        if (expansion !== expansionCom) setExpansionCom(expansion);
    }, [expansion])

    /**
     * 点击展开 / 收起
     */
    const clickExpansion = () => {
        onClickExpansion && onClickExpansion(!expansionCom);
    }

    /**
     * 处理class
     * @return class名
     */
    const handClass = (): string => {
        let str: string = 'vertical-menu paraui-vertical-menu';
        if (className) str += ' ' + className;
        if (color) str += ' paraui-vertical-menu-' + color;
        if (!expansion) str += ' vertical-menu-shrink';
        return str;
    }

    /** 头像memo */
    const LogoMemo = useMemo(() => {
        return props.logoProps && <Logo {...logoProps} expansion={expansionCom}/>
    }, [logoProps, expansionCom])

    /** 菜单memo */
    const MenuListMemo = useMemo(() => {
        return props.menuListProps &&
            <VerticalMenuList {...menuListProps}
                              color={color}
                              expansion={expansionCom}
                              selectMenu={selectMenu}
                              onClickMenu={onClickMenu}
                              shrinkOthers={shrinkOthers}
            />
    }, [menuListProps, expansionCom, selectMenu, onClickMenu, color])

    /** 底部展开收起 */
    const ExpansionMemo = useMemo(() => {
        if (!showExpansion) return null;
        return (
            <FooterExpansion clickExpansion={clickExpansion} {...footerExpansionProps} expansion={expansionCom}/>
        )
    }, [expansionCom, onClickExpansion, footerExpansionProps, onClickExpansion, showExpansion])

    return (
        <div
            className={handClass()}
            style={style}
        >
            {/* 头像 */}
            {LogoMemo}
            {/* 菜单列表 */}
            {MenuListMemo}
            {/* 展开收起 */}
            {ExpansionMemo}
        </div>
    );
}

export default Menu;
