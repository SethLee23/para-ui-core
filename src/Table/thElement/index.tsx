/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格th元素
 */
import React, {FunctionComponent, useRef} from "react";
import {closest, getStringInNumber} from "../util";
import {$prefixCls} from "../../GlobalContext/constant";
import {HeadDataProps} from "../interface";
import './index.scss';

export interface DragResultProps {
    width: number;
    left: number;
}

export interface ThElementProps {
    className?: string;
    style?: React.CSSProperties;
    children?: any;
    /** 是否拖动 */
    draggable?: boolean;
    /** 表格每列没设置宽度的默认宽度, 默认80 */
    lineWidth?: number;
    /** 表格列配置 */
    headCell?: HeadDataProps;
    /** 拖动放下事件 */
    onDragDown?: (result: DragResultProps) => void;

    [name: string]: any;
}

interface ConstDataProps {
    /** 当前按下去的位置 */
    startX: number;
    /** 移动的位置 */
    moveX: number;
    /** 表格 */
    table: HTMLDivElement | null;
    /** 表格容器,用来放线的父级 */
    tableContainer: HTMLDivElement | null;
    /** 线 */
    lineDom: HTMLDivElement | null;
    /** 表格th */
    th: HTMLElement | null;
}

export const ThElement: FunctionComponent<ThElementProps> = (props: ThElementProps) => {
    const {
        className,
        style,
        children,
        draggable,
        lineWidth = 80,
        headCell,
        onDragDown,
        ...otherProps
    } = props;
    const domRef = useRef<any>(null);

    const constData = useRef<ConstDataProps>({
        startX: 0,
        moveX: 0,
        table: null,
        tableContainer: null,
        lineDom: null,
        th: null
    })

    // 处理最小宽度
    const handMinWidth = (e: any): DragResultProps => {
        let minWidth = lineWidth;
        // 自身设置列宽度小于默认列宽度,最小取自身的
        if (headCell?.width) {
            const width = getStringInNumber(headCell.width);
            if (width < minWidth) minWidth = width;
        }
        const thWidth = constData.current.th!.offsetWidth; // th宽度
        const moveX = e.clientX - constData.current.startX; // 移动的位置
        let handWidth = thWidth + moveX;
        const initX = constData.current.th!.offsetLeft + thWidth;
        let left = initX + moveX;
        // 移动以后的宽度小于最小宽度,取最小宽度
        if (handWidth < minWidth) {
            // 超出大小限制
            handWidth = minWidth;
            left = constData.current.th!.offsetLeft + handWidth;
        }
        return {
            width: handWidth, // 宽度
            left // 定位线居左距离
        };
    }

    // 鼠标移动事件
    const mousemove = (e: any) => {
        const result: DragResultProps = handMinWidth(e);
        constData.current.lineDom!.style.left = result.left + 'px';
    }

    // 鼠标抬起
    const mouseup = (e: any) => {
        const dom: any = domRef.current;
        const result: DragResultProps = handMinWidth(e);
        dom.style.width = result.width + 'px';
        constData.current.tableContainer?.removeChild(constData.current.lineDom!);
        constData.current.table?.classList.remove(`${$prefixCls}-table-draggable`);
        onDragDown && onDragDown(result)
        window.removeEventListener('mousemove', mousemove);
        window.removeEventListener('mouseup', mouseup);
    }

    // 鼠标按下
    const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        constData.current.startX = e.clientX;
        constData.current.table = closest(domRef.current, `.${$prefixCls}-table`);
        constData.current.tableContainer = closest(domRef.current, `.${$prefixCls}-table .table-container`);
        constData.current.th = closest(domRef.current, 'th');
        constData.current.table?.classList.add(`${$prefixCls}-table-draggable`);
        appendLine();
        window.addEventListener('mousemove', mousemove);
        window.addEventListener('mouseup', mouseup);
    }

    /** 添加定位线 */
    const appendLine = () => {
        if (!constData.current.tableContainer || !constData.current.th) return;
        const tableDom = closest(domRef.current, `.${$prefixCls}-table .table-container table`);
        const tableContainerHeight = constData.current.tableContainer.offsetHeight;
        const tableDomHeight = tableDom.offsetHeight
        let div: HTMLDivElement = document.createElement('div');
        div.setAttribute('class', 'table-pos-line');
        // 定位线高度
        div.style.height = (tableDomHeight > tableContainerHeight ? tableContainerHeight : tableDomHeight) + 'px';
        // 定位线的居左距离
        div.style.left = constData.current.th.offsetLeft + constData.current.th.offsetWidth + 'px';
        constData.current.lineDom = div;
        constData.current.tableContainer.appendChild(div);
    }

    /** 拖动元素 */
    const handDrag = () => {
        if (!draggable) return null;
        return (
            <div
                className="th-element-draggable-box"
                onMouseDown={onMouseDown}
            ></div>
        )
    }

    // 处理className
    const handClass = () => {
        let str: string = 'th-element';
        if (draggable) str += ' th-element-draggable';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <th
            className={handClass()}
            style={style}
            {...otherProps}
            ref={domRef}
        >
            {children}
            {handDrag()}
        </th>
    )
}

export default ThElement;
