/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicPagination = `
import Pagination from '@para-ui/core/Pagination';

const changePage = (num: number | undefined) => {
    console.log(num);
}
const changeRowsPerPage = (num: number | undefined) => {
    console.log(num)
}

<Pagination
    total={100000}
    page={2}
    changePage={changePage}
    changeRowsPerPage={changeRowsPerPage}
/>
`;

export const complexPagination = `
import Pagination from '@para-ui/core/Pagination';

const changePage = (num: number | undefined) => {
    console.log(num);
}
const skipFunc = (num: number | undefined) => {
    console.log(num)
}
const changeRowsPerPage = (num: number | undefined) => {
    console.log(num)
}

<Pagination
    type="complex"
    total={100000}
    page={3}
    changePage={changePage}
    skipFunc={skipFunc}
    changeRowsPerPage={changeRowsPerPage}
/>
`;

export const customerPagination = `
import Pagination from '@para-ui/core/Pagination';

const changePage = (num: number | undefined) => {
    console.log(num);
}
const skipFunc = (num: number | undefined) => {
    console.log(num)
}
const changeRowsPerPage = (num: number | undefined) => {
    console.log(num)
}

<Pagination
    type={['sizes', 'currentPage', 'pageRow', 'pager', 'jumper']}
    flippingArrow={['prev', 'next']}
    total={100000}
    page={3}
    changePage={changePage}
    skipFunc={skipFunc}
    changeRowsPerPage={changeRowsPerPage}
/>
`;
