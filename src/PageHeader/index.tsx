/**
 * @author linhd
 * @date 2021/11/17 14:30
 * @description 页头
 */
import React, { FunctionComponent, useMemo } from 'react';
import { PageHeaderProps } from './interface';
import HorizontalMenu from './horizontalMeun';
import HorizontalMeunRight from './horizontalMeunRight';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

export const PageHeader: FunctionComponent<PageHeaderProps> = (props: PageHeaderProps) => {
    const { leftRender, menuListProps, footerProps, selectMenu, onClickMenu, className, style } = props;

    const LeftMemo = useMemo(() => {
        return leftRender && <div className="page-header-left">{leftRender}</div>;
    }, [leftRender]);

    const MenuMemo = useMemo(() => {
        return (
            props.menuListProps && (
                <div className="menu-box">
                    <HorizontalMenu
                        {...menuListProps}
                        selectMenu={selectMenu}
                        onClickMenu={onClickMenu}
                    />
                </div>
            )
        );
    }, [menuListProps, selectMenu, onClickMenu]);

    const FooterMemo = useMemo(() => {
        return props.footerProps && <HorizontalMeunRight {...footerProps} />;
    }, [footerProps]);

    /**
     * 处理class
     */
    const handClass = () => {
        let str: string = `${$prefixCls}-page-header`;
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
        >
            {/* 左侧内容 */}
            {LeftMemo}
            {/* 菜单 */}
            {MenuMemo}
            {/* 右侧 */}
            {FooterMemo}
        </div>
    );
};

export default PageHeader;
