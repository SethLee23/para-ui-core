/**
 * @author linhd
 * @date 2024/8/1 15:42
 * @description 排序容器
 */
import React, {FunctionComponent, ReactNode, useRef} from 'react';
import clsx from "clsx";
import {$prefixCls} from "../GlobalContext/constant";
import {ReactSortable} from 'react-sortablejs';
import Drag from "@para-ui/icons/Drag";
import './index.scss';
import {DeepClone} from "@paraview/lib";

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
    /** 删除多余字段selected,chosen, 默认true */
    deleteSurplus?: boolean;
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
        deleteSurplus,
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

    /** 数组交换位置 */
    const moveElementToNthPosition = (arr: SortBoxListItemProps[], indexA: number, indexB: number) => {
        // 使用splice方法移除索引a处的元素，并将其存储在变量element中
        const element = arr.splice(indexA, 1)[0];
        // 在索引n处插入被移除的元素
        arr.splice(indexB, 0, element);
        return arr;
    }

    const onDragSort = (newList: SortBoxListItemProps[]) => {
    }

    const onEnd = (evt: any) => {
        if (evt.oldIndex === evt.newIndex) return;
        const newList: SortBoxListItemProps[] = [...(list || [])];
        moveElementToNthPosition(newList, evt.oldIndex, evt.newIndex);
        newList.forEach((item: SortBoxListItemProps) => {
            if(deleteSurplus) {
                delete item.selected;
                delete item.chosen;
            }
        })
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
                onEnd={onEnd}
            >
                {handleContent()}
            </ReactSortable>
        </div>
    );
};

export default SortBox;
