/**
 * @author linhd
 * @date 2021/10/26 13:57
 * @description 分页
 */
import React, {FunctionComponent, useState, useEffect, useMemo, useRef} from 'react';
import PaginationCom from 'rc-pagination';
import FirstPage from '@para-ui/icons/DoubleLeft';
import LastPage from '@para-ui/icons/DoubleRight';
import NavigateBefore from '@para-ui/icons/Left';
import NavigateNext from '@para-ui/icons/Right';
import Select from '../Select';
import TextField from '../TextField';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import GlobalContext from "@para-ui/core/GlobalContext";
import {$prefixCls, $rcPrefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface PaginationProps {
    /** class名称 */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 模式 */
    type?: 'simple' | 'complex';
    /** 自适应模式 只有type=complex生效 */
    autoType?: boolean;
    /** 总数 */
    total?: number;
    /** 每页行数 */
    rowsPerPage?: number[];
    /** 当前选中每页行数 */
    currentRowsPerPage?: number;
    /** 当前页数 */
    page?: number;
    /** 跳转页数 */
    skipFunc?: (num?: number, skipValue?: number) => void;
    /** 下拉框弹窗内容 */
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    /** 改变页数 */
    changePage?: (num?: number) => void;
    /** 改变每页行数 */
    changeRowsPerPage?: (num: number) => void;
}

interface listProps {
    /** 显示名 */
    label: string;
    /** 值 */
    value: number
}

interface constDataProps {
    /** 模式 */
    type?: 'simple' | 'complex';
    /** 自适应模式 只有type=complex生效 */
    autoType?: boolean;
    /** 改变屏幕大小定时器 */
    timer?: any;
    /** 改变屏幕大小设置class定时器 */
    timerClass?: any;
    /** 改变分页数据定时器 */
    changePagination?: any;
}

export const Pagination: FunctionComponent<PaginationProps> = (props: PaginationProps) => {
    const {
        className,
        style,
        type = 'simple',
        autoType = true,
        total = 0,
        rowsPerPage = [10, 20, 30],
        currentRowsPerPage = 10,
        page = 1,
        skipFunc,
        changePage,
        changeRowsPerPage,
        getPopupContainer
    } = props;
    const {
        language,
        locale
    } = React.useContext(GlobalContext);
    const [currentRowsPerPageCom, setCurrentRowsPerPageCom] = useState<number>(currentRowsPerPage); // 当前选中每页行数
    const [pageCom, setPageCom] = useState<number>(page); // 当前页数
    const [totalPage, setTotalPage] = useState<number>(); // 总页数
    const [skipValue, setSkipValue] = useState<number>();
    const [rowsPerPageCom, setRowsPerPageCom] = useState<listProps[]>([]);
    const [typeCom, setTypeCom] = useState<'simple' | 'complex'>();
    const refDom: any = useRef<any>();
    const [constData] = useState<constDataProps>({})
    constData.type = type;
    constData.autoType = autoType;

    const intl = useFormatMessage('Pagination', localeJson);

    useEffect(() => {
        return () => {
            window.removeEventListener("resize", changeSize);
            clearTimeout(constData.timer);
            clearTimeout(constData.timerClass);
            clearTimeout(constData.changePagination);
        }
    }, [])

    useEffect(() => {
        if (currentRowsPerPage !== currentRowsPerPageCom) setCurrentRowsPerPageCom(currentRowsPerPage);
    }, [currentRowsPerPage])

    useEffect(() => {
        if (page !== pageCom) {
            setPageCom(page);
        }
    }, [page])

    useEffect(() => {
        const num: number = Number(totalPage)
        if (pageCom > num && num !== pageCom) {
            setPageCom(num);
        }
    }, [pageCom, totalPage])

    useEffect(() => {
        const num: number = Math.ceil(total / currentRowsPerPageCom);
        // props.page 防止外部传入自定义页面,设置无效(表格分页)
        setTotalPage(num || (props.page || 1));
    }, [currentRowsPerPageCom, total])

    useEffect(() => {
        const arr: listProps[] = [];
        for (let i = 0, l = rowsPerPage.length; i < l; i++) {
            const item: number = rowsPerPage[i];
            const arrItem: listProps = {
                label: item.toString(),
                value: item
            }
            arr.push(arrItem)
        }
        setRowsPerPageCom(arr);
    }, [props.rowsPerPage])

    useEffect(() => {
        setTypeCom(type);
    }, [type])

    useEffect(() => {
        if (type === 'complex' && autoType) {
            changeSize();
            // 复杂模式,且开启自适应模式
            window.addEventListener("resize", changeSize);
        } else {
            window.removeEventListener("resize", changeSize);
            setTypeCom(type);
        }
    }, [type, autoType])

    useEffect(() => {
        if (constData.type === 'complex' && constData.autoType) {
            changePagination();
        }
    }, [total, currentRowsPerPageCom, pageCom, language])

    /**
     * 改变了分页数据,需要判断当前是否换行了
     * */
    const changePagination = () => {
        clearTimeout(constData.changePagination)
        constData.changePagination = setTimeout(() => {
            const current: any = refDom.current;
            const skipDom = current && current.querySelector('.skip-page-memo');
            // 简单模式,不存在跳转
            if (skipDom) {
                // 复杂模式,换行了 -> 变成简单模式
                if (current.offsetTop !== skipDom.offsetTop) {
                    setTypeCom('simple');
                }
            } else {
                setTypeCom('complex');
                // 简单模式 -> 复杂, 需要再次判断是否换行了
                changePagination();
            }
        })
    }

    /** 屏幕宽度发生变化 */
    const changeSize = () => {
        clearTimeout(constData.timer);
        clearTimeout(constData.timerClass);
        const current: any = refDom.current;
        if (!current) return;
        current.classList.add($prefixCls + '-pagination-over');
        constData.timer = setTimeout(() => {
            if (!current) return;
            const skipDom = current.querySelector('.skip-page-memo');
            // 简单模式,不存在跳转
            if (skipDom) {
                // 复杂模式,换行了 -> 变成简单模式
                if (current.offsetTop !== skipDom.offsetTop) {
                    setTypeCom('simple');
                }
            } else {
                setTypeCom('complex');
                // 简单模式 -> 复杂, 需要再次判断是否换行了
                changeSize();
            }
            constData.timerClass = setTimeout(() => {
                current.classList.remove($prefixCls + '-pagination-over');
            }, 200)
        }, 200)
    }

    // 点击每页行数下拉
    const clickRowsPerPage = (num: number) => {
        if (num === currentRowsPerPageCom) return;
        setCurrentRowsPerPageCom(num);
        if (changeRowsPerPage) changeRowsPerPage(num);
    }

    // 点击分页
    const clickPage = (type: 'first' | 'last' | 'next' | 'prev' | 'pagination') => (value?: any) => {
        let num: number | undefined = pageCom;
        switch (type) {
            case "first":
                if (pageCom === 1) return;
                num = 1;
                break;
            case "prev":
                if (pageCom === 1) return;
                num--
                break;
            case "last":
                if (pageCom === totalPage) return;
                num = totalPage;
                break;
            case "next":
                if (pageCom === totalPage) return;
                num++
                break;
            case "pagination":
                num = value;
                break;
            default:
                break;
        }
        if (num !== undefined) setPageCom(num);
        changePage && changePage(num);
    }

    // 鼠标按下
    const keyPress = (event: any) => {
        const arr: string[] = ['E', 'e', '.', '-'];
        if (arr.indexOf(event.key) !== -1) {
            event.preventDefault();
        }
    }

    // 回车事件
    const keyUp = (event: any) => {
        if (event.keyCode === 13) {
            let num: number = parseInt(skipValue && skipValue.toString() || '0');
            if (num <= 0) {
                num = 1;
                setSkipValue(num);
            }
            if (num > Number(totalPage)) {
                num = Number(totalPage);
                setSkipValue(num);
            }
            // 回车事件
            if (skipFunc) skipFunc(num, skipValue);
            setPageCom(num);
            changePage && changePage(num);
        }
    }

    // 改变输入框
    const changeSkipValue = (event: any) => {
        setSkipValue(event.target.value);
    }

    /* 总数量 */
    const TotalMemo = useMemo(() => {
        // 共{total}条
        return (
            <div className="total-num">{intl({id: 'total'}, {total})}</div>
        )
    }, [total, language, locale]);

    /* 每页行数 */
    const PageLineMemo = useMemo(() => {
        return (
            <div className="page-line-memo">
                {/* 每页行数 */}
                <span>{intl({id: 'linePerPage'})}</span>
                <Select
                    className={'page-line-select'}
                    size={"medium"}
                    value={currentRowsPerPageCom}
                    list={rowsPerPageCom}
                    hideErrorDom={true}
                    onChange={clickRowsPerPage}
                    allowClear={false}
                    getPopupContainer={getPopupContainer}
                />
            </div>
        )
    }, [rowsPerPageCom, currentRowsPerPageCom, getPopupContainer, language, locale]);

    /* 当前页面 */
    const CurrentPageMemo = useMemo(() => {

        const html = <>
            <span className="current-page-num">{pageCom}</span>
            <span className="current-page-sign">/</span>
            <span className="current-page-last">{totalPage}</span>
        </>

        return (
            <div className="current-page">
                {intl({id: 'currentPage'}, {currentPage: html})}
            </div>
        )
    }, [pageCom, totalPage, language, locale]);

    /* 页码 */
    const PaginationMemo = useMemo(() => {
        return (
            <div className="pagination-content">
                <div className="left-page">
                    <div onClick={clickPage('first')} className={pageCom === 1 ? 'disabled-btn' : ''}>
                        <FirstPage />
                    </div>
                    <div onClick={clickPage('prev')} className={pageCom === 1 ? 'disabled-btn' : ''}>
                        <NavigateBefore />
                    </div>
                </div>
                {
                    typeCom === 'complex' && <PaginationCom
                        prefixCls={$rcPrefixCls + '-pagination'}
                        current={pageCom}
                        pageSize={currentRowsPerPageCom}
                        total={total}
                        jumpPrevIcon={'...'}
                        jumpNextIcon={'...'}
                        onChange={clickPage('pagination')}
                        showTitle={false}
                    />
                }
                <div className="right-page">
                    <div onClick={clickPage('next')} className={pageCom === totalPage ? 'disabled-btn' : ''}>
                        <NavigateNext />
                    </div>
                    <div onClick={clickPage('last')} className={pageCom === totalPage ? 'disabled-btn' : ''}>
                        <LastPage />
                    </div>
                </div>
            </div>
        )
    }, [total, pageCom, totalPage, currentRowsPerPageCom, typeCom])

    /* 跳转页数 */
    const SkipPageMemo = useMemo(() => {
        return (
            <div className="skip-page-memo">
                {/* 跳转到 */}
                <span>{intl({id: 'jumpTo'})}</span>
                <TextField
                    className={'skip-page-text-field'}
                    size={"medium"}
                    type="number"
                    value={skipValue || ''}
                    onChange={changeSkipValue}
                    rightIcon={intl({id: 'page'})}
                    hideErrorDom={true}
                    onKeyDown={keyPress}
                    onKeyUp={keyUp}
                />
            </div>
        )
    }, [skipValue, totalPage, language, locale])

    // 处理class
    const handClass = (): string => {
        let str: string = $prefixCls + '-pagination';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style} ref={refDom}>
            {typeCom === 'complex' && TotalMemo}
            {CurrentPageMemo}
            {PageLineMemo}
            {PaginationMemo}
            {typeCom === 'complex' && SkipPageMemo}
        </div>
    )
}

export default Pagination;
