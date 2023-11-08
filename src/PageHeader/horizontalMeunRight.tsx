/**
 * @author linhd
 * @date 2021/8/10 16:16
 * @description 横向菜单右侧
 */
import React, {FunctionComponent, useState, useEffect, useMemo, useRef} from 'react';
import Button from '../Button';
import Popover from '../Popover';
import AutoTips from '../AutoTips';
import Down from '@para-ui/icons/Down';
import Right from '@para-ui/icons/Right';
import {
    FooterProps,
    LanguageProps,
    LanguageItemProps,
    BackSelfcareProps,
    BtnListProps,
    UserProps,
    BtnListItemProps,
    UserListProps,
    HelpProps
} from './interface';
import {$prefixCls} from '../GlobalContext/constant';
import {DeepClone, UUID} from '@paraview/lib';

/* 返回自助服务 */
const BackSelfcare: FunctionComponent<BackSelfcareProps> = (props: BackSelfcareProps) => {
    const {icon, label, render, onClick, className} = props;

    /**
     * 点击按钮
     * @param e 元素
     */
    const onClickCom = (e: any) => {
        onClick && onClick(e);
    };

    /**
     * 处理内容
     * @return {ReactNode}
     */
    const handContent = () => {
        return (
            <Button
                startIcon={icon}
                variant={'contained'}
                onClick={onClickCom}
                size={'small'}
            >
                {label}
            </Button>
        );
    };

    /**
     * 处理class
     * @return {string} class名
     */
    const handClass = () => {
        let str: string = 'back-btn';
        if (className) str += ` ${className}`;
        return str;
    };

    return <>{render ? render : <div className={handClass()}>{handContent()}</div>}</>;
};

/** 帮助 */
const Help: FunctionComponent<HelpProps> = (props: HelpProps) => {
    const {icon, label, render, onClick, className} = props;

    /**
     * 处理class
     * @return {string} class名
     */
    const handClass = () => {
        let str: string = 'help-btn';
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <>
            {render ? (
                render
            ) : (
                <div
                    className={handClass()}
                    onClick={onClick}
                >
                    {icon && <span className="icon">{icon}</span>}
                    {/* label */}
                    {label && <span className="label">{label}</span>}
                </div>
            )}
        </>
    );
};

/* 国际化 */
const Language: FunctionComponent<LanguageProps> = (props: LanguageProps) => {
    const {language = [], selectLang = '', onClick, className, render} = props;
    const [langJson, setLangJson] = useState<any>({}); // 国际化
    const [selectItem, setSelectItem] = useState<any>({}); // 选中对象
    const [showDialog, setShowDialog] = useState<boolean>(false); // 显示弹出菜单

    useEffect(() => {
        const item: any = langJson[selectLang] || {};
        setSelectItem(item);
    }, [selectLang, langJson]);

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
    };

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'language';
        if (className) str += ` ${className}`;
        if (showDialog) str += ' language-select';
        return str;
    };

    /**
     * 是否显示
     * @param bol
     */
    const onVisibleChange = (bol: boolean) => {
        setShowDialog(bol);
    };

    /**
     * 下拉内容
     * */
    const selectPopover = () => {
        /**
         * 处理每一项className
         * @param item {LanguageItemProps} 详情
         * @return class名
         */
        const handMenuClassItem = (item: LanguageItemProps) => {
            let str: string = 'menu-popover-item';
            if (item.value === selectItem.value) str += ' menu-popover-item-select';
            return str;
        };

        return (
            <div className="menu-popover-box">
                {language.map((item: LanguageItemProps, index: number) => {
                    return (
                        <div
                            className={handMenuClassItem(item)}
                            key={index}
                            onClick={clickLangItem(item)}
                        >
                            {item.icon && <span className="icon">{item.icon}</span>}
                            {/* label */}
                            {item.label && (
                                <span
                                    className="label"
                                    style={{marginLeft: '5px'}}
                                >
                                    {item.label}
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        );
    };

    /** 内容 */
    const itemLanguage = () => {
        /** 处理显示的内容 */
        const handContent = () => {
            return (
                <>
                    {selectItem.icon && <span className="language-item-icon">{selectItem.icon}</span>}
                    {/* label */}
                    {selectItem.label && <span className="language-item-label">{selectItem.label}</span>}
                </>
            );
        };

        return (
            <Popover
                trigger={'hover'}
                visible={showDialog}
                placement={'bottom-start'}
                content={selectPopover()}
                overlayClassName={`${$prefixCls}-horizontal-meun-right-popover`}
                onVisibleChange={onVisibleChange}
            >
                <div className="language-item">{handContent()}</div>
            </Popover>
        );
    };

    return (
        <>
            {render ? (
                render
            ) : (
                <div className={handClass()}>
                    {/* 内容 */}
                    {itemLanguage()}
                </div>
            )}
        </>
    );
};

/* 按钮组 */
const BtnList: FunctionComponent<BtnListProps> = (props: BtnListProps) => {
    const {list = [], render, className, onClick} = props;

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'btn-list';
        if (className) str += ` ${className}`;
        return str;
    };

    /**
     * 点击按钮
     * @param item {BtnListItemProps} 详情
     * @param e 元素
     */
    const clickItem = (item: BtnListItemProps) => (e: any) => {
        onClick && onClick(item, e);
    };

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
                    {item.icon && <span className="btn-list-item-icon">{item.icon}</span>}
                    {/* label */}
                    {item.label && <span className="btn-list-item-label">{item.label}</span>}
                </>
            );
        };

        return (
            <>
                {list.map((item: BtnListItemProps, index: number) => {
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
                    );
                })}
            </>
        );
    }, [list]);

    return (
        <>
            {render ? (
                render
            ) : (
                <div className={handClass()}>
                    {/* 内容 */}
                    {ContentMemo}
                </div>
            )}
        </>
    );
};

/** 用户下拉菜单子级 */
interface UserMenuChildrenProps {
    item: UserListProps;
    /** 选中value */
    selectValue: string;
    /** selectId */
    selectId: string;
    /** 移入id */
    hoverId: string;
    /** 首层是否显示 */
    showDialog: boolean;
    idMapLast: any;
    clickUserItem: (item: UserListProps) => () => void;
    onMouseEnter?: (item: UserListProps) => void;
    onMouseLeave?: (item: UserListProps) => void;

    [name: string]: any;
}

const UserMenuChildren: FunctionComponent<UserMenuChildrenProps> = (props: UserMenuChildrenProps) => {
    const {item, selectValue, selectId, clickUserItem, hoverId, showDialog, idMapLast, onMouseEnter, onMouseLeave} =
        props;
    const [showDialogCom, setShowDialogCom] = useState<boolean>(false); // 显示弹出菜单
    const [hoverIdCom, setHoverIdCom] = useState<string>(''); // hover

    useEffect(() => {
        if (showDialog === false) setShowDialogCom(false);
        return () => {
            setHoverIdCom('')
        }
    }, [showDialog]);

    const onMouseEnterChildCom = (item: UserListProps) => {
        setHoverIdCom(item._paraui_menu_id);
    };

    const onMouseLeaveChildCom = () => {
    };

    /**
     * 处理每一项className
     * @return class名
     */
    const handMenuClassItem = () => {
        let str: string = 'menu-popover-item';
        //if (item.value === selectValue) str += ' menu-popover-item-select';
        if (hoverId === item._paraui_menu_id) str += ' menu-popover-item-hover';
        if (idMapLast[hoverId] && idMapLast[hoverId].indexOf(item._paraui_menu_id) !== -1)
            str += ' menu-popover-item-hover';
        if (idMapLast[selectId] && idMapLast[selectId].indexOf(item._paraui_menu_id) !== -1)
            str += ' menu-popover-item-select';
        return str;
    };

    /**
     * 处理popover内容
     * */
    const handPopoverContent = () => {
        if (item.children && item.children.length > 0) {
            return (
                <div className="menu-popover-box">
                    {item.children &&
                        item.children.map((item: LanguageItemProps, index: number) => {
                            return (
                                <UserMenuChildren
                                    item={item}
                                    selectValue={selectValue}
                                    clickUserItem={clickUserItem}
                                    onMouseEnter={() => onMouseEnterChildCom(item)}
                                    onMouseLeave={onMouseLeaveChildCom}
                                    hoverId={hoverIdCom}
                                    showDialog={showDialog}
                                    selectId={selectId}
                                    idMapLast={idMapLast}
                                    key={index}
                                />
                            );
                        })}
                </div>
            );
        }
    };

    /**
     * 是否显示
     * @param bol
     */
    const onVisibleChange = (bol: boolean) => {
        setShowDialogCom(bol);
        if (!bol) setHoverIdCom('');
    };

    return (
        <Popover
            visible={showDialogCom}
            trigger={'hover'}
            placement={'left-start'}
            content={handPopoverContent()}
            onVisibleChange={onVisibleChange}
            overlayClassName={`${$prefixCls}-horizontal-meun-right-popover ${$prefixCls}-horizontal-meun-right-popover-children`}
        >
            <div
                className={handMenuClassItem()}
                onClick={clickUserItem(item)}
                onMouseEnter={onMouseEnter}
                onMouseLeave={onMouseLeave}
            >
                {item.icon && (
                    <span
                        className="icon"
                        style={{marginRight: '5px'}}
                    >
                        {item.icon}
                    </span>
                )}
                {/* label */}
                {item.label && <span className="label"><AutoTips>{item.label}</AutoTips></span>}
                {item.children && item.children.length > 0 && (
                    <span className="icon icon-right">
                        <Right />
                    </span>
                )}
            </div>
        </Popover>
    );
};

/* 用户 */
const User: FunctionComponent<UserProps> = (props: UserProps) => {
    const {img, imgRender, label, render, className, list, onClick, onClickMenu, selectValue} = props;
    const [listCom, setListCom] = useState<UserListProps[]>([]);
    const [selectId, setSelectId] = useState<string>(''); // 选中id
    const [showDialog, setShowDialog] = useState<boolean>(false); // 显示弹出菜单
    const [hoverId, setHoverId] = useState<string>(''); // hover
    const [idMapLastCom, setIdMapLastCom] = useState<any>({}); // idMap
    const [timerJson] = useState<any>({});
    const posDom: any = useRef<any>();
    const constData = useRef<any>({
        listJson: {}
    });

    useEffect(() => {
        return () => {
            clearTimeout(timerJson.timer);
        };
    }, []);

    useEffect(() => {
        handList();
    }, [list]);

    useEffect(() => {
        const keys = Object.keys(constData.current.listJson);
        for (let i = 0, l = keys.length; i < l; i++) {
            const item = constData.current.listJson[keys[i]];
            if (item.value === selectValue) {
                setSelectId(item._paraui_menu_id);
                break;
            }
        }
    }, [selectValue, list]);

    /** 处理list */
    const handList = () => {
        const json: any = {};
        const idMap: any = {}; // 所有id,层级map
        const idMapLast: any = {}; // 最后一层菜单,层级map
        const recurrenceFunc = (daraChildArr: UserListProps[], parent?: any) => {
            for (let i = 0, l = daraChildArr.length; i < l; i++) {
                const item: any = daraChildArr[i];
                item._paraui_menu_id = `_paraui_menu_id_${UUID()}`; // 设置唯一id
                json[item._paraui_menu_id] = item;
                if (parent) {
                    const idList: any = DeepClone(idMap[parent._paraui_menu_id] || []);
                    idList.push(item._paraui_menu_id);
                    idMap[item._paraui_menu_id] = [...idList];
                } else {
                    // 不存在parent,第一级
                    idMap[item._paraui_menu_id] = [item._paraui_menu_id];
                    item._paraui_menu_first = true;
                }
                if (item.children && item.children.length > 0) {
                    recurrenceFunc(item.children, item);
                } else {
                    // 不存在children,为点击菜单选项
                    idMapLast[item._paraui_menu_id] = idMap[item._paraui_menu_id];
                }
            }
        };
        recurrenceFunc(list || []);
        constData.current.listJson = json;
        setListCom([...(list || [])]);
        setIdMapLastCom(idMapLast);
    };

    /**
     * 点击
     * @param e 元素
     */
    const onClickCom = (e: any) => {
        onClick && onClick(e);
    };

    /**
     * 点击语言下拉
     * @param item {UserListProps} 当前项参数
     */
    const clickUserItem = (item: UserListProps) => () => {
        if (item.children && item.children.length > 0) return;
        onClickMenu && onClickMenu(item.value, item);
        setShowDialog(false);
        setHoverId('');
    };

    const onMouseEnterChild = (item: UserListProps) => {
        setHoverId(item._paraui_menu_id);
    };

    const onMouseLeaveChild = () => {
    };

    /**
     * 是否显示
     * @param bol
     */
    const onVisibleChange = (bol: boolean) => {
        setShowDialog(bol);
        if (!bol) setHoverId('');
    };

    /**
     * 下拉内容
     * */
    const selectPopover = () => {
        if (listCom.length === 0) return null;

        const handStyleWidth = () => {
            const styleJson: any = {};
            if (posDom && posDom.current) {
                styleJson.minWidth = `${posDom.current.getBoundingClientRect().width}px`;
            }
            return styleJson;
        };

        return (
            <div
                className="menu-popover-box"
                style={handStyleWidth()}
            >
                {listCom && listCom.map((item: LanguageItemProps, index: number) => {
                    return (
                        <UserMenuChildren
                            item={item}
                            selectValue={selectValue}
                            clickUserItem={clickUserItem}
                            onMouseEnter={() => onMouseEnterChild(item)}
                            onMouseLeave={onMouseLeaveChild}
                            hoverId={hoverId}
                            showDialog={showDialog}
                            selectId={selectId}
                            idMapLast={idMapLastCom}
                            key={index}
                        />
                    );
                })}
            </div>
        );
    };

    /**
     * 处理内容
     * @return {ReactNode}
     */
    const handContent = () => {
        return (
            <>
                {imgRender
                    ? imgRender
                    : img && (
                    <img
                        src={img}
                        alt=""
                    />
                )}
                {label && <span className="label" style={{marginLeft: '12px'}}>{label}</span>}
                {list && list.length > 0 && (
                    <span className="arrow">
                        <Down />
                    </span>
                )}
            </>
        );
    };

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'logo';
        if (className) str += ` ${className}`;
        if (showDialog) str += ' logo-show-dialog';
        return str;
    };

    return (
        <>
            {render ? (
                render
            ) : (
                <Popover
                    trigger={'hover'}
                    visible={showDialog}
                    placement={'bottom-start'}
                    content={selectPopover()}
                    overlayClassName={`${$prefixCls}-horizontal-meun-right-popover`}
                    onVisibleChange={onVisibleChange}
                >
                    <div
                        className={handClass()}
                        onClick={onClickCom}
                        ref={posDom}
                    >
                        {handContent()}
                    </div>
                </Popover>
            )}
        </>
    );
};

export const HorizontalMeunRight: FunctionComponent<FooterProps> = (props: FooterProps) => {
    const {className = '', backSelfcareProps, languageProps, btnListProps, userProps, helpProps, render} = props;

    /**
     * 处理class
     * @return class名
     */
    const handClass = () => {
        let str: string = 'horizontal-meun-right';
        if (className) str += ` ${className}`;
        return str;
    };

    /** 返回自助服务 */
    const BackSelfcareMemo = useMemo(() => {
        return backSelfcareProps && <BackSelfcare {...backSelfcareProps} />;
    }, [backSelfcareProps]);

    /** 帮助 */
    const HelpMemo = useMemo(() => {
        return helpProps && <Help {...helpProps} />;
    }, [helpProps]);

    /** language */
    const LanguageMemo = useMemo(() => {
        return languageProps && <Language {...languageProps} />;
    }, [languageProps]);

    /** 按钮组 */
    const BtnListMemo = useMemo(() => {
        return btnListProps && <BtnList {...btnListProps} />;
    }, [btnListProps]);

    /** UserMemo */
    const UserMemo = useMemo(() => {
        return userProps && <User {...userProps} />;
    }, [userProps]);

    return (
        <>
            {render ? (
                render
            ) : (
                <div className={handClass()}>
                    {/* 返回自助服务 */}
                    {BackSelfcareMemo}
                    {/* 帮组 */}
                    {HelpMemo}
                    {/* language */}
                    {LanguageMemo}
                    {/* 按钮组 */}
                    {BtnListMemo}
                    {/* 用户 */}
                    {UserMemo}
                </div>
            )}
        </>
    );
};

export default HorizontalMeunRight;
