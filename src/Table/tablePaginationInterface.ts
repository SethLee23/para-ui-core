/**
* @author linhd
* @date 2021/8/6 11:07
* @description 表格分页参数
*/
import {PaginationFlippingArrow, PaginationLayout} from "../Pagination";

/** 表格分页参数 */
export interface TablePaginationProps {
    /** 自适应分页,根据外容器大小,改变分页模式 */
    autoPagination?: boolean;
    /** 分页模式 */
    paginationType?: 'simple' | 'complex' | PaginationLayout[];
    /** 方向键layout，默认全有 */
    flippingArrow?: PaginationFlippingArrow[];
    /** 总条数 */
    total?: number;
    /** 当前页 */
    page?: number;
    /** 每页行数 */
    rowsPerPage?: number[];
    /** 当前选中每页行数 */
    currentRowsPerPage?: number;
    /** 改变页数 */
    changePage?: (num?: number) => void;
    /** 改变每页行数 */
    changeRowsPerPage?: (num: number) => void;
}
