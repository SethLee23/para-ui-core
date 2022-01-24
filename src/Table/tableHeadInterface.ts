/**
 * @author linhd
 * @date 2021/8/6 11:07
 * @description 表格头部参数
 */
import React from 'react';
import {TableHeadBodyPublicProps, SelectStatus} from './interface';

/** 表格头部参数 */
export interface TableHeadProps extends TableHeadBodyPublicProps {
    /** 排序触发事件 property: 属性名 */
    onRequestSort?: (event: React.MouseEvent<unknown>, property: string) => void;
    /** 全选事件 */
    selectAll?: (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void;
    /** 选中状态 */
    selectStatus?: SelectStatus;
    /** 是否过滤 */
    filter?: boolean;
    /** 显示列 */
    showList?: any[];
    /** 改变显示列 bol true重置 */
    changeShowList: (headShowArr: any, bol?: boolean, item?: any) => void;
    /** 过滤值 */
    selectFilter: any;
    /** 改变过滤 */
    changeFilter?: (val: any) => void;
    /** 外部显示列,隐藏事件 */
    hideShowColumns?: () => void;
    /** 外部显示列,定位元素 */
    outsideShowColumns?: HTMLButtonElement | null;
    /** 指定每行key */
    rowKey?: string;
}