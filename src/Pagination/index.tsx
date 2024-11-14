/**
 * @author linhd
 * @date 2022/12/13 2:19 PM
 * @description 分页组件
 */
import React, { FunctionComponent, useEffect, useMemo, useRef, useState } from 'react';
import GlobalContext from '../GlobalContext';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import TextField from '../TextField';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import Select from '../Select';
import Button from '../Button';
import NavigateBefore from '@para-ui/icons/Left';
import PaginationCom from 'rc-pagination';
import NavigateNext from '@para-ui/icons/Right';
import DoubleLeft from '@para-ui/icons/DoubleLeft';
import DoubleRight from '@para-ui/icons/DoubleRight';
import './index.scss';

/**
 * sizes: 总数
 * pageRow：每页行数
 * pager: 切换页数
 * jumper： 跳转到
 * */
export type PaginationLayout = 'sizes' | 'pageRow' | 'pager' | 'jumper';

export type PaginationFlippingArrow = 'prev' | 'next';

export interface PaginationProps {
    /** class名称 */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 模式 */
    type?: 'simple' | 'complex' | PaginationLayout[];
    /** 分页模式 按钮/数字 */
    pagerType?: 'btn' | 'num';
    /** 方向键layout，默认全有 */
    flippingArrow?: PaginationFlippingArrow[];
    /** 自适应模式 只有type=complex生效，默认true */
    autoType?: boolean;
    /** 总数 */
    total?: number;
    /** 每页行数 */
    rowsPerPage?: number[];
    /** 当前选中每页行数 */
    currentRowsPerPage?: number;
    /** 当前页数 */
    page?: number;
    /** 当前页数最大限制,
     * true 默认限制,不超过总页数
     * */
    pageMaxLimit?: boolean;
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
    value: number;
}

interface constDataProps {
    /** 模式 */
    type?: 'simple' | 'complex' | PaginationLayout[];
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
        pagerType = 'num',
        autoType = true,
        total = 0,
        rowsPerPage = [10, 20, 50, 100],
        flippingArrow = ['prev', 'next'],
        currentRowsPerPage = 10,
        page = 1,
        pageMaxLimit = true,
        skipFunc,
        changePage,
        changeRowsPerPage,
        getPopupContainer
    } = props;
    const { language, locale } = React.useContext(GlobalContext);
    const intl = useFormatMessage('Pagination', localeJson);
    const [currentRowsPerPageCom, setCurrentRowsPerPageCom] = useState<number>(currentRowsPerPage); // 当前选中每页行数
    const [rowsPerPageCom, setRowsPerPageCom] = useState<listProps[]>([]); // 每页显示的行数
    const [pageCom, setPageCom] = useState<number>(page); // 当前页数
    const [totalPage, setTotalPage] = useState<number>(); // 总页数
    const [skipValue, setSkipValue] = useState<number>(); // 跳转页数
    const [typeCom, setTypeCom] = useState<'simple' | 'complex' | PaginationLayout[]>(); // 组件类型
    const refDom: any = useRef<any>();
    const constData = useRef<constDataProps>({});
    constData.current.type = type;
    constData.current.autoType = autoType;

    useEffect(() => {
        return () => {
            window.removeEventListener('resize', changeSize);
            clearTimeout(constData.current.timer);
            clearTimeout(constData.current.timerClass);
            clearTimeout(constData.current.changePagination);
        };
    }, []);

    useEffect(() => {
        setTypeCom(type);
    }, [type]);

    useEffect(() => {
        setPageCom(page);
    }, [page]);

    // 当前选中每页行数
    useEffect(() => {
        setCurrentRowsPerPageCom(currentRowsPerPage);
    }, [currentRowsPerPage]);

    // 下拉页数列表
    useEffect(() => {
        const arr: listProps[] = [];
        for (let i = 0, l = rowsPerPage.length; i < l; i++) {
            const item: number = rowsPerPage[i];
            const arrItem: listProps = {
                label: item.toString() + intl({ id: 'barPage' }),
                value: item
            };
            arr.push(arrItem);
        }
        setRowsPerPageCom(arr);
    }, [props.rowsPerPage, locale]);

    useEffect(() => {
        const num: number = Number(totalPage);
        if (pageMaxLimit && pageCom > num && num !== pageCom) {
            setPageCom(num);
        }
    }, [pageCom, totalPage, pageMaxLimit]);

    useEffect(() => {
        const num: number = Math.ceil(total / currentRowsPerPageCom);
        // props.page 防止外部传入自定义页面,设置无效(表格分页)
        setTotalPage(num || props.page || 1);
    }, [currentRowsPerPageCom, total]);

    useEffect(() => {
        if (type === 'complex' && autoType) {
            changeSize();
            // 复杂模式,且开启自适应模式
            window.addEventListener('resize', changeSize);
        } else {
            window.removeEventListener('resize', changeSize);
            setTypeCom(type);
        }
    }, [type, autoType]);

    useEffect(() => {
        if (constData.current.type === 'complex' && constData.current.autoType) {
            changePagination();
        }
    }, [total, currentRowsPerPageCom, pageCom, language]);

    /**
     * 改变了分页数据,需要判断当前是否换行了
     * */
    const changePagination = () => {
        clearTimeout(constData.current.changePagination);
        constData.current.changePagination = setTimeout(() => {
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
        });
    };

    /** 改变屏幕大小 */
    const changeSize = () => {
        clearTimeout(constData.current.timer);
        clearTimeout(constData.current.timerClass);
        const current: any = refDom.current;
        if (!current) return;
        current.classList.add(`${$prefixCls}-pagination-over`);
        constData.current.timer = setTimeout(() => {
            if (!current) return;
            const moduleDom = current.querySelector('.pagination-content');
            const skipDom = current.querySelector('.skip-page-memo');
            // 简单模式,不存在跳转
            if (moduleDom) {
                // 复杂模式,换行了 -> 变成简单模式
                if (current.offsetTop !== skipDom.offsetTop) {
                    setTypeCom('simple');
                }
            } else {
                setTypeCom('complex');
                // 简单模式 -> 复杂, 需要再次判断是否换行了
                changeSize();
            }
            constData.current.timerClass = setTimeout(() => {
                current.classList.remove(`${$prefixCls}-pagination-over`);
            }, 200);
        }, 200);
    };

    /**
     * 是否存在当前类型
     * */
    const notLayout = (layout: PaginationLayout) => {
        return constData.current.type instanceof Array && constData.current.type.indexOf(layout) === -1;
    };

    // 点击分页
    const clickPage = (type: 'first' | 'last' | 'next' | 'prev' | 'pagination') => (value?: any) => {
        let num: number | undefined = pageCom;
        switch (type) {
            /*case "first":
                if (pageCom === 1) return;
                num = 1;
                break;*/
            case 'prev':
                if (pageCom === 1) return;
                num--;
                break;
            /*case "last":
                if (pageCom === totalPage) return;
                num = totalPage;
                break;*/
            case 'next':
                if (pageCom === totalPage) return;
                num++;
                break;
            case 'pagination':
                num = value;
                break;
        }
        if (num !== undefined) setPageCom(num);
        changePage && changePage(num);
    };

    // 点击每页行数下拉
    const clickRowsPerPage = (num: number) => {
        if (num === currentRowsPerPageCom) return;
        setCurrentRowsPerPageCom(num);
        if (changeRowsPerPage) changeRowsPerPage(num);
    };

    // 鼠标按下
    const keyPress = (event: any) => {
        const arr: string[] = ['E', 'e', '.', '-'];
        if (arr.indexOf(event.key) !== -1) {
            event.preventDefault();
        }
    };

    // 回车事件
    const keyUp = (event: any) => {
        if (event.keyCode === 13) {
            let num: number = parseInt((skipValue && skipValue.toString()) || '0');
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
    };

    // 改变输入框
    const changeSkipValue = (event: any) => {
        setSkipValue(event.target.value);
    };

    const formatNumber = (num: number) => {
        const reg = /(?=(\B)(\d{3})+$)/g;
        return num.toString().replace(reg, ',');
    };

    /* 总数量 */
    const TotalMemo = useMemo(() => {
        if (typeCom === 'simple' || notLayout('sizes')) {
            return null;
        }
        // 共{total}条
        const totalFormat = formatNumber(total);
        return <div className="total-num pagination-space">{intl({ id: 'total' }, { total: totalFormat })}</div>;
    }, [total, language, locale, typeCom]);

    /* 每页行数 */
    const PageLineMemo = useMemo(() => {
        if (notLayout('pageRow')) {
            return null;
        }
        return (
            <div className="page-line-memo pagination-space">
                <Select
                    className={'page-line-select'}
                    size={'large'}
                    value={currentRowsPerPageCom}
                    list={rowsPerPageCom}
                    hideErrorDom={true}
                    onChange={clickRowsPerPage}
                    allowClear={false}
                    getPopupContainer={getPopupContainer}
                />
            </div>
        );
    }, [rowsPerPageCom, currentRowsPerPageCom, getPopupContainer, language, locale, typeCom]);

    /** 分页上一页 */
    const jumpPrevIcon = () => {
        return (
            <div className="jump-prev-icon">
                <span>...</span>
                <DoubleLeft />
            </div>
        );
    };

    /** 分页下一页 */
    const jumpNextIcon = () => {
        return (
            <div className="jump-next-icon">
                <span>...</span>
                <DoubleRight />
            </div>
        );
    };

    /* 页码 */
    const PaginationMemo = useMemo(() => {
        if (typeCom === 'simple' || pagerType !== 'num' || notLayout('pager')) {
            return null;
        }
        return (
            <div className="pagination-content pagination-space">
                {flippingArrow.indexOf('prev') !== -1 && (
                    <div className="left-page">
                        <div
                            onClick={clickPage('prev')}
                            className={pageCom === 1 ? 'disabled-btn' : ''}
                        >
                            <NavigateBefore />
                        </div>
                    </div>
                )}
                <PaginationCom
                    prefixCls={`${$rcPrefixCls}-pagination`}
                    current={pageCom}
                    pageSize={currentRowsPerPageCom}
                    total={total}
                    jumpPrevIcon={jumpPrevIcon()}
                    jumpNextIcon={jumpNextIcon()}
                    onChange={clickPage('pagination')}
                    showTitle={false}
                />
                {flippingArrow.indexOf('next') !== -1 && (
                    <div className={'right-page'}>
                        <div
                            onClick={clickPage('next')}
                            className={pageCom === totalPage ? 'disabled-btn' : ''}
                        >
                            <NavigateNext />
                        </div>
                    </div>
                )}
            </div>
        );
    }, [total, pageCom, totalPage, currentRowsPerPageCom, typeCom, props.flippingArrow, pagerType]);

    /** 页码btn */
    const PaginationBtnMemo = useMemo(() => {
        if (notLayout('pager') || (typeCom !== 'simple' && pagerType !== 'btn')) {
            return null;
        }
        return (
            <div className="pagination-btn-content pagination-space">
                <Button
                    variant="outlined"
                    size={'large'}
                    startIcon={<NavigateBefore />}
                    onClick={clickPage('prev')}
                    disabled={pageCom === 1}
                >
                    {intl({ id: 'prevPage' })}
                </Button>
                <Button
                    variant="outlined"
                    size={'large'}
                    endIcon={<NavigateNext />}
                    onClick={clickPage('next')}
                    disabled={pageCom === totalPage}
                >
                    {intl({ id: 'nextPage' })}
                </Button>
            </div>
        );
    }, [pageCom, totalPage, pagerType, typeCom, locale]);

    /* 跳转页数 */
    const SkipPageMemo = useMemo(() => {
        if (notLayout('jumper')) {
            return null;
        }
        return (
            <div className="skip-page-memo pagination-space">
                {/* 跳转到 */}
                <span>{intl({ id: 'jumpTo' })}</span>
                <TextField
                    className={'skip-page-text-field'}
                    size={'large'}
                    type="number"
                    value={skipValue || ''}
                    onChange={changeSkipValue}
                    hideErrorDom={true}
                    onKeyDown={keyPress}
                    onKeyUp={keyUp}
                />
                <span>
                    / {totalPage}
                    {intl({ id: 'page' })}
                </span>
            </div>
        );
    }, [skipValue, totalPage, language, locale, typeCom]);

    // 处理class
    const handClass = (): string => {
        let str: string = `${$prefixCls}-pagination`;
        /*if (flippingArrow.indexOf('first') === -1 && flippingArrow.indexOf('prev') === -1)
            str += ' ' + $prefixCls + '-pagination-no-left-arrow';
        if (flippingArrow.indexOf('next') === -1 && flippingArrow.indexOf('last') === -1)
            str += ' ' + $prefixCls + '-pagination-no-right-arrow';*/
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
            ref={refDom}
        >
            {TotalMemo}
            {PaginationMemo}
            {PaginationBtnMemo}
            {PageLineMemo}
            {SkipPageMemo}
        </div>
    );
};
export default Pagination;
