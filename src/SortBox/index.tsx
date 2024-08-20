/**
 * @author linhd
 * @date 2024/8/1 15:42
 * @description 排序容器
 */
import React, {FunctionComponent, ReactNode} from 'react';
import clsx from "clsx";
import {$prefixCls} from "../GlobalContext/constant";
import {ReactSortable} from 'react-sortablejs';
import Drag from "@para-ui/icons/Drag";
import './index.scss';

export interface SortBoxListItemProps {
    render?: ReactNode;

    [name: string]: any;
}

export interface SortBoxProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 类型 */
    type?: 'border' | 'none' | 'fill';
    /** marginBottom */
    marginBottom?: string;
    /** 数据 */
    list?: SortBoxListItemProps[];
    /** 排序事件 */
    onSort?: (list: SortBoxListItemProps[]) => void;
}

export const SortBox: FunctionComponent<SortBoxProps> = (props: SortBoxProps) => {
    const {
        className,
        style,
        type = 'fill',
        list,
        marginBottom = '10px',
        onSort
    } = props;

    const handleContent = () => {
        return (
            list?.map((item: SortBoxListItemProps, index: number) => {
                return (
                    <div className={'sort-item'} key={index} style={{marginBottom: marginBottom}}>
                        <div className={'content'}>
                            {item.render}
                        </div>
                        <div className={'opera-box'}>
                            <span className={'sort-icon'}>
                                <Drag />
                            </span>
                        </div>
                    </div>
                )
            })
        )
    }

    const onDragSort = (newList: SortBoxListItemProps[]) => {
        onSort && onSort(newList);
    }

    return (
        <div
            className={clsx(
                className,
                `${$prefixCls}-sort-box`,
                `${$prefixCls}-sort-box-${type}`,
            )}
            style={style}
        >
            <ReactSortable
                list={list as any || []}
                handle={'.sort-icon'}
                animation={150}
                setList={onDragSort}
            >
                {handleContent()}
            </ReactSortable>
        </div>
    );
};

export default SortBox;
