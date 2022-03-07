/**
 * @author linhd
 * @date 2021/8/10 16:16
 * @description 横向菜单右侧
 */
import React, {FunctionComponent, useState, useEffect, useMemo, useRef} from 'react';
import {createPortal} from 'react-dom';
import Button from '../Button';
import {
    Popper
} from '@material-ui/core';
import Down from '@para-ui/icons/Down';
import {
    FooterProps,
    LanguageProps,
    LanguageItemProps,
    BackSelfcareProps,
    BtnListProps,
    UserProps,
    BtnListItemProps,
    UserListProps
} from './interface';

/* 返回自助服务 */
const BackSelfcare: FunctionComponent<BackSelfcareProps> = (props: BackSelfcareProps) => {
    const {
        icon,
        label,
        render,
        onClick,
        className
    } = props;

    /**
     * 点击按钮
     * @param e 元素
     */
    const onClickCom = (e: any) => {
        onClick && onClick(e)
    }

    /**
     * 处理内容
     * @return {ReactNode}
     */
    const handContent = () => {
        return <Button startIcon={icon} variant={"contained"}
            onClick={onClickCom}>{label}</Button>
    }

    /**
     * 处理class
     * @return {string} class名
     */
    const handClass = () => {
        let str: string = 'back-btn';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <>
            {
                render ? render : (
                    <div className={handClass()}>
                        {handContent()}
                    </div>
                )
            }
        </>
    )
}

/* 国际化 */
const Language: FunctionComponent<LanguageProps> = (props: LanguageProps) => {
    const {
        language = [],
        selectLang = '',
        onClick,
        className,
        render
    } = props;
    const [langJson, setLangJson] = useState<any>({}); // 国际化
    const [selectItem, setSelectItem] = useState<any>({}); // 选中对象
    const [showDialog, setShowDialog] = useState<boolean>(false); // 显示弹出菜单
    const [anchorEl, setAnchorEl] = useState<any>(null); // 显示弹出菜单定位元素
    const [timerJson] = useState<any>({});

    useEffect(() => {
        const item: any = langJson[selectLang] || {};
        setSelectItem(item);
    }, [selectLang, langJson])

    useEffect(() => {
        const json: any = {};
        for (let i = 0, l = language.length; i < l; i++) {
            const item: LanguageItemProps = language[i];
            if (item.value) json[item.value] = item;
        }
        setLangJson(json);
    }, [language]);

    /**
     * 点击语言下拉
     * @param item {LanguageItemProps} 当前项参数
     */
    const clickLangItem = (item: LanguageItemProps) => () => {
        onClick && onClick(item.value, item);
        setShowDialog(false);
    }

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'language';
        if (className) str += ' ' + className;
        if (showDialog) str += ' language-select'
        return str;
    }

    /**
     * 鼠标移出
     * @param e 元素
     */
    const MouseLeaveItem = (e: any) => {
        timerJson.timer = setTimeout(() => {
            setShowDialog(false);
            setAnchorEl(null);
        }, 100)
    }

    /**
     * 鼠标移入
     * @param bol {boolean} 移入元素,还是移入popover
     * @param e 元素
     */
    const mouseEnterItem = (bol: boolean) => (e: any) => {
        clearTimeout(timerJson.timer);
        setShowDialog(true);
        if (bol) setAnchorEl(e.target);
    }

    /** 内容 */
    const ItemLanguageMemo = useMemo(() => {
        /** 处理显示的内容 */
        const handContent = () => {
            return (
                <>
                    {
                        selectItem.icon && <span className="language-item-icon">{selectItem.icon}</span>
                    }
                    {/* label */}
                    {selectItem.label && <span className="language-item-label">{selectItem.label}</span>}
                </>
            )
        }

        return (
            <div
                className="language-item"
                onMouseLeave={MouseLeaveItem}
                onMouseEnter={mouseEnterItem(true)}
            >
                {handContent()}
            </div>
        )
    }, [selectItem, language, timerJson])

    /** 弹出菜单 */
    const MenuPopoverMemo = useMemo(() => {
        /**
         * 处理className
         * @return class名
         */
        const handPopoverClass = () => {
            let str: string = 'paraui-horizontal-meun-right-popover menu-popover';
            return str;
        }

        /**
         * 处理每一项className
         * @param item {LanguageItemProps} 详情
         * @return class名
         */
        const handMenuClassItem = (item: LanguageItemProps) => {
            let str: string = 'menu-popover-item';
            if (item.value === selectItem.value) str += ' menu-popover-item-select';
            return str;
        }

        const MenuPopover = () => {
            return (
                <Popper
                    open={showDialog}
                    anchorEl={anchorEl}
                    disablePortal
                    placement="bottom-end"
                    onMouseLeave={MouseLeaveItem}
                    onMouseEnter={mouseEnterItem(false)}
                    className={handPopoverClass()}
                >
                    <div className="menu-popover-box">
                        {
                            language.map((item: LanguageItemProps, index: number) => {
                                return (
                                    <div
                                        className={handMenuClassItem(item)}
                                        key={index}
                                        onClick={clickLangItem(item)}
                                    >
                                        {item.icon && <span className="icon">{item.icon}</span>}
                                        {/* label */}
                                        {item.label &&
                                            <span className="label" style={{marginLeft: '5px'}}>{item.label}</span>}
                                    </div>
                                )
                            })
                        }
                    </div>
                </Popper>
            )
        }

        return createPortal(<MenuPopover />, document.getElementsByTagName('body')[0])
    }, [language, selectItem, showDialog, anchorEl, timerJson, onClick])

    return (
        <>
            {
                render ? render : (
                    <div className={handClass()}>
                        {/* 内容 */}
                        {ItemLanguageMemo}
                        {/* 弹出菜单 */}
                        {showDialog && MenuPopoverMemo}
                    </div>
                )
            }
        </>
    )
}

/* 按钮组 */
const BtnList: FunctionComponent<BtnListProps> = (props: BtnListProps) => {
    const {
        list = [],
        render,
        className,
        onClick
    } = props;

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'btn-list';
        if (className) str += ' ' + className;
        return str;
    }

    /**
     * 点击按钮
     * @param item {BtnListItemProps} 详情
     * @param e 元素
     */
    const clickItem = (item: BtnListItemProps) => (e: any) => {
        onClick && onClick(item, e);
    }

    /** 内容 */
    const ContentMemo = useMemo(() => {
        /**
         * 处理显示的内容
         * @param item {BtnListItemProps} 详情
         * @return {ReactNode}
         */
        const handContent = (item: BtnListItemProps) => {
            return (
                <>
                    {
                        item.icon && <span className="btn-list-item-icon">{item.icon}</span>

                    }
                    {/* label */}
                    {item.label && <span className="btn-list-item-label">{item.label}</span>}
                </>
            )
        }

        return (
            <>
                {
                    list.map((item: BtnListItemProps, index: number) => {
                        let str: string = 'btn-list-item';
                        if (item.sign) str += ' btn-list-item-sign';
                        return (
                            <div
                                className={str}
                                key={index}
                                onClick={clickItem(item)}
                            >
                                {handContent(item)}
                            </div>
                        )
                    })
                }
            </>
        )
    }, [list])

    return (
        <>
            {
                render ? render : (
                    <div className={handClass()}>
                        {/* 内容 */}
                        {ContentMemo}
                    </div>
                )
            }
        </>
    )
}

/* 用户 */
const User: FunctionComponent<UserProps> = (props: UserProps) => {
    const {
        img,
        imgRender,
        label,
        render,
        className,
        list,
        onClick,
        onClickMenu,
        selectValue
    } = props;
    const [showDialog, setShowDialog] = useState<boolean>(false); // 显示弹出菜单
    const [anchorEl, setAnchorEl] = useState<any>(null); // 显示弹出菜单定位元素
    const [timerJson] = useState<any>({});
    const posDom: any = useRef<any>();

    useEffect(() => {
        return () => {
            clearTimeout(timerJson.timer);
        }
    }, [])

    /**
     * 点击
     * @param e 元素
     */
    const onClickCom = (e: any) => {
        onClick && onClick(e)
    }

    /**
     * 点击语言下拉
     * @param item {UserListProps} 当前项参数
     */
    const clickUserItem = (item: UserListProps) => () => {
        onClickMenu && onClickMenu(item.value, item);
        setShowDialog(false);
    }

    /**
     * 鼠标移出
     * @param e 元素
     */
    const MouseLeaveItem = (e: any) => {
        timerJson.timer = setTimeout(() => {
            setShowDialog(false);
            setAnchorEl(null);
        }, 100)
    }

    /**
     * 鼠标移入
     * @param bol {boolean} 移入元素,还是移入popover
     * @param e 元素
     */
    const mouseEnterItem = (bol: boolean) => (e: any) => {
        clearTimeout(timerJson.timer);
        setShowDialog(true);
        if (bol) setAnchorEl(posDom.current);
    }

    /** 弹出菜单 */
    const MenuPopoverMemo = useMemo(() => {
        /**
         * 处理className
         * @return class名
         */
        const handPopoverClass = () => {
            let str: string = 'paraui-horizontal-meun-right-popover menu-popover';
            return str;
        }

        /**
         * 处理每一项className
         * @param item {LanguageItemProps} 详情
         * @return class名
         */
        const handMenuClassItem = (item: LanguageItemProps) => {
            let str: string = 'menu-popover-item';
            if (item.value === selectValue) str += ' menu-popover-item-select';
            return str;
        }

        const MenuPopover = () => {
            const handStyleWidth = () => {
                const styleJson: any = {};
                if (anchorEl) {
                    styleJson.width = anchorEl.getBoundingClientRect().width + 'px';
                }
                return styleJson;
            }
            return (
                <Popper
                    open={showDialog}
                    anchorEl={anchorEl}
                    disablePortal
                    placement="bottom-end"
                    onMouseLeave={MouseLeaveItem}
                    onMouseEnter={mouseEnterItem(false)}
                    className={handPopoverClass()}
                >
                    <div className="menu-popover-box" style={handStyleWidth()}>
                        {
                            list && list.map((item: LanguageItemProps, index: number) => {
                                return (
                                    <div
                                        className={handMenuClassItem(item)}
                                        key={index}
                                        onClick={clickUserItem(item)}
                                    >
                                        {item.icon &&
                                            <span className="icon" style={{marginRight: '5px'}}>{item.icon}</span>}
                                        {/* label */}
                                        {item.label && <span className="label">{item.label}</span>}
                                    </div>
                                )
                            })
                        }
                    </div>
                </Popper>
            )
        }

        return createPortal(<MenuPopover />, document.getElementsByTagName('body')[0])
    }, [list, selectValue, showDialog, anchorEl, timerJson])

    /**
     * 处理内容
     * @return {ReactNode}
     */
    const handContent = () => {
        if (render) return render;
        return <>
            {imgRender ? imgRender : (img && <img src={img} alt="" />)}
            {label && <span className='label'>{label}</span>}
            {list && list.length > 0 && <span className="arrow"><Down /></span>}
        </>
    }

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'logo';
        if (className) str += ' ' + className;
        if (showDialog) str += ' logo-show-dialog';
        return str;
    }

    return (
        <div
            className={handClass()}
            onClick={onClickCom}
            onMouseLeave={MouseLeaveItem}
            onMouseEnter={mouseEnterItem(true)}
            ref={posDom}
        >
            {handContent()}
            {/* 弹出菜单 */}
            {showDialog && MenuPopoverMemo}
        </div>
    )
}

export const HorizontalMeunRight: FunctionComponent<FooterProps> = (props: FooterProps) => {
    const {
        className = '',
        backSelfcareProps,
        languageProps,
        btnListProps,
        userProps,
        render
    } = props;

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'paraui-horizontal-meun-right';
        if (className) str += ' ' + className;
        return str;
    }

    /** 返回自助服务 */
    const BackSelfcareMemo = useMemo(() => {
        return backSelfcareProps && <BackSelfcare {...backSelfcareProps} />
    }, [backSelfcareProps])

    /** language */
    const LanguageMemo = useMemo(() => {
        return languageProps && <Language {...languageProps} />
    }, [languageProps])

    /** 按钮组 */
    const BtnListMemo = useMemo(() => {
        return btnListProps && <BtnList {...btnListProps} />
    }, [btnListProps])

    /** UserMemo */
    const UserMemo = useMemo(() => {
        return userProps && <User {...userProps} />
    }, [userProps])

    return (
        <>
            {
                render ? render : (
                    <div className={handClass()}>
                        {/* 返回自助服务 */}
                        {BackSelfcareMemo}
                        {/* language */}
                        {LanguageMemo}
                        {/* 按钮组 */}
                        {BtnListMemo}
                        {/* 用户 */}
                        {UserMemo}
                    </div>
                )
            }
        </>
    )
}

export default HorizontalMeunRight;
