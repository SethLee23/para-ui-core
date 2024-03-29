/**
 * @author linhd
 * @date 2023/11/8 10:39
 * @description 描述文本+描述列表
 */
import React, {Fragment, FunctionComponent, ReactNode, useEffect, useState} from 'react';
import Title, {TitleProps} from "../Title";
import AutoTips from "../AutoTips";
import CollapseBox from "../CollapseBox";
import Button from "../Button";
import clsx from 'clsx';
import {$prefixCls} from '../GlobalContext/constant';
import useGlobalProps from '../Hooks/useGlobalProps';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import './index.scss';
import {pixelReplacement} from "../Utils";

export interface DescriptionsListProps {
    /** 标题 */
    label?: ReactNode;
    /** 内容 */
    content?: ReactNode;
    /** 占比列，默认占比1 */
    column?: number;

    [name: string]: any;
}

export interface DescriptionsProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 横向padding设置 */
    paddingRight?: number | string;
    /** 布局 */
    layout?: 'horizontal' | 'vertical';
    /** 是否展示边框 */
    border?: boolean;
    /** 标题 */
    title?: TitleProps | string;
    /** 列表配置 */
    list?: DescriptionsListProps[];
    /**
     *  每一列默认等分数,
     *  layout='horizontal' 默认3等分
     *  layout='vertical' 默认4等分
     * */
    column?: number;
    /**
     * 是否折叠,默认不折叠
     * 只有横向，没有边框才有这功能
     * */
    collapse?: boolean;
    /**
     * 是否展开，默认不展开,渲染首次
     * */
    defaultOpen?: boolean;
    /**
     * 是否展开，默认不展开,外部控制
     * */
    open?: boolean;
    /**
     * 收起状态最小高度
     * 默认60
     * */
    collapsedHeight?: string | number;
    /**
     * 折叠回调
     * */
    onCollapse?: (bol: boolean) => void;
}

const Descriptions: FunctionComponent<DescriptionsProps> = (props: DescriptionsProps) => {
    const {
        className,
        style,
        paddingRight = 40,
        layout = 'horizontal',
        border,
        title,
        list,
        column,
        collapse,
        defaultOpen = false,
        open,
        collapsedHeight = 60,
        onCollapse
    } = props;
    const intl = useFormatMessage('Descriptions', localeJson);
    const [openCom, setOpenCom] = useState<boolean>(false);
    const [rowConfig, setRowConfig] = useState<DescriptionsListProps[][]>([]); // 二维数组,每一行配置信息

    useEffect(() => {
        if (defaultOpen !== undefined) setOpenCom(defaultOpen);
    }, [defaultOpen])

    useEffect(() => {
        if (open !== undefined) setOpenCom(open);
    }, [open])

    useEffect(() => {
        const listCom = list ? list : [];
        const rowCount: number = handleRowCount();
        let accumulate: number = 0;
        const arr: DescriptionsListProps[][] = [];
        let arrChild: DescriptionsListProps[] = [];
        for (let i = 0, l = listCom.length; i < l; i++) {
            const item = listCom[i];
            accumulate += (item.column || 1);
            arrChild.push(item);
            if (accumulate >= rowCount) {
                arr.push(arrChild);
                arrChild = [];
                accumulate = 0;
            } else if (i === listCom.length - 1) {
                arr.push(arrChild);
            }
        }
        setRowConfig(arr);
    }, [list, layout, column])

    /** 处理行个数 */
    const handleRowCount = () => {
        if (column) return column;
        if (layout === 'horizontal' && !border) {
            return 4;
        }
        return layout === 'horizontal' ? 3 : 4;
    }

    /** 处理横向展示 */
    const handleContentHorizontal = (item: DescriptionsListProps[], index: number) => {
        return (
            <tr key={index}>
                {
                    item.map((itemChild: DescriptionsListProps, indexChild: number) => {
                        return (
                            <Fragment key={indexChild}>
                                {/* 内容 */}
                                {
                                    border ? (
                                        <>
                                            <th colSpan={itemChild.column || 1}>{itemChild.label}</th>
                                            <td colSpan={itemChild.column || 2}>{itemChild.content}</td>
                                        </>
                                    ) : (
                                        <td colSpan={itemChild.column || 1}>
                                            <div className={'item-container'} style={{paddingRight: pixelReplacement(paddingRight)}}>
                                                <span className={'title'}><AutoTips>{itemChild.label}</AutoTips>:</span>
                                                <span
                                                    className={'content'}><AutoTips>{itemChild.content}</AutoTips></span>
                                            </div>
                                        </td>
                                    )
                                }

                            </Fragment>
                        )
                    })
                }
            </tr>
        )
    }

    /** 处理纵向展示 */
    const handleContentVertical = (item: DescriptionsListProps[], index: number) => {
        return (
            <Fragment key={index}>
                {/* 标题 */}
                <tr>
                    {
                        item.map((itemChild: DescriptionsListProps, indexChild: number) => {
                            return (
                                <th key={indexChild} colSpan={itemChild.column || 1}>
                                    {itemChild.label}
                                </th>
                            )
                        })
                    }
                </tr>
                {/* 内容 */}
                <tr>
                    {
                        item.map((itemChild: DescriptionsListProps, indexChild: number) => {
                            return (
                                <td key={indexChild} colSpan={itemChild.column || 1}>
                                    {itemChild.content}
                                </td>
                            )
                        })
                    }
                </tr>
            </Fragment>
        )
    }

    /** 处理内容 */
    const handleContent = () => {
        return (
            <div className={'table-box'}>
                <table>
                    <tbody>
                    {
                        rowConfig.map((item: DescriptionsListProps[], index: number) => {
                            if (layout === 'horizontal') return handleContentHorizontal(item, index);
                            return handleContentVertical(item, index);
                        })
                    }
                    </tbody>
                </table>
            </div>
        )
    }

    /** 处理标题 */
    const handleLabel = () => {
        if (title) {
            let titleProps: TitleProps = {title: ''};
            if (typeof title === 'string') titleProps.title = title;
            else titleProps = title;
            return (
                <Title {...titleProps}></Title>
            )
        }
    }

    const onClickCollapse = () => {
        onCollapse && onCollapse(!openCom);
        if (open === undefined) setOpenCom(!openCom);
    }

    /** 处理是否折叠 */
    const handleContentCollapse = () => {
        if (collapse && !border) {
            return (
                <>
                    <CollapseBox in={openCom} collapsedHeight={collapsedHeight}>
                        {handleContent()}
                    </CollapseBox>
                    <Button onClick={onClickCollapse} className={'collapse-btn'} variant={"text"}>
                        {openCom ? intl('retractAll') : intl('expandAll')}
                    </Button>
                </>
            )
        }
        return handleContent();
    }

    return (
        <div style={style} className={
            clsx(
                `${$prefixCls}-descriptions`,
                className,
                `${$prefixCls}-descriptions-${layout}`,
                {
                    [`${$prefixCls}-descriptions-border`]: border
                }
            )
        }>
            {handleLabel()}
            {handleContentCollapse()}
        </div>
    )
}

export default Descriptions;
