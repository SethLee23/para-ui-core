import React from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Pagination from '../../../src/Pagination';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('Pagination Component', () => {
    it('Minimalism', () => {
        let page: number | undefined;
        let pageRow: number | undefined;
        const Test = () => {
            const changePage = (num: number | undefined) => {
                page = num;
            }
            const changeRowsPerPage = (num: number | undefined) => {
                pageRow = num;
            }
            return (
                <Pagination
                    total={100000}
                    page={2}
                    changePage={changePage}
                    changeRowsPerPage={changeRowsPerPage}
                />
            )
        }
        const {container} = render(<Test />);
        const btnType = container.querySelector('.pagination-btn-content');
        expect(btnType).toBeInTheDocument();
        const btnPrev = container.querySelector('.pagination-btn-content button:first-child')!;
        fireEvent.click(btnPrev);
        expect(page).toBe(1);
        const btnNext = container.querySelector('.pagination-btn-content button:last-child')!;
        fireEvent.click(btnNext);
        expect(page).toBe(2);
        const selectClick = container.querySelector('.select-content')!;
        fireEvent.click(selectClick);
        const selectItem = document.querySelector('.select-popover-list-item:nth-of-type(2)')!;
        fireEvent.click(selectItem);
        expect(pageRow).toBe(20);
    })
    it('multifunctional', () => {
        let page: number | undefined;
        let pageRow: number | undefined;
        const Test = () => {
            const changePage = (num: number | undefined) => {
                page = num;
            }
            const skipFunc = (num: number | undefined) => {
                page = num;
            }
            const changeRowsPerPage = (num: number | undefined) => {
                pageRow = num;
            }
            return (
                <Pagination
                    type="complex"
                    total={100000}
                    page={3}
                    changePage={changePage}
                    skipFunc={skipFunc}
                    changeRowsPerPage={changeRowsPerPage}
                />
            )
        }
        const {container} = render(<Test />);
        const totalDom = container.querySelector('.total-num');
        const paginationContentDom = container.querySelector('.pagination-content');
        const btnType = container.querySelector('.pagination-btn-content');
        expect(totalDom).toBeInTheDocument();
        expect(paginationContentDom).toBeInTheDocument();
        expect(btnType).not.toBeInTheDocument();
        const leftPage = container.querySelector('.left-page > div')!;
        fireEvent.click(leftPage);
        expect(page).toBe(2);
        const rightPage = container.querySelector('.right-page > div')!;
        fireEvent.click(rightPage);
        expect(page).toBe(3);
        const paginationItemCom = container.querySelector('.component-pagination > .component-pagination-item-1')!;
        fireEvent.click(paginationItemCom);
        expect(page).toBe(1);
        const inputDom = container.querySelector('.skip-page-memo input')!;
        fireEvent.change(inputDom, {target: {value: 3}});
        fireEvent.keyUp(inputDom, {keyCode: 13});
        expect(page).toBe(3);
        fireEvent.change(inputDom, {target: {value: 3000000}});
        fireEvent.keyDown(inputDom, {key: 'E'});
        fireEvent.keyUp(inputDom, {keyCode: 13});
        expect(page).toBe(10000);
        fireEvent.change(inputDom, {target: {value: 0}});
        fireEvent.keyUp(inputDom, {keyCode: 13});
        expect(page).toBe(1);
        act(() => {
            const refDom = container.querySelector(`.${$prefixCls}-pagination`)!;
            Object.defineProperty(refDom, 'offsetTop', {value: 100});
            const skipDom = container.querySelector('.skip-page-memo')!;
            let bol = false;
            Object.defineProperty(refDom, 'querySelector', {
                value: () => {
                    if (bol) return null;
                    return skipDom;
                }
            });
            Object.defineProperty(skipDom, 'offsetTop', {value: 130});
            window.dispatchEvent(new Event('resize'));
            setTimeout(() => {
                const btnList = container.querySelector('.pagination-btn-content')!;
                expect(btnList).toBeInTheDocument();
            }, 500)
            jest.advanceTimersByTime(500)
        })
    })
    it('multifunctional autoType', () => {
        let page: number | undefined;
        let pageRow: number | undefined;
        const Test = () => {
            const changePage = (num: number | undefined) => {
                page = num;
            }
            const skipFunc = (num: number | undefined) => {
                page = num;
            }
            const changeRowsPerPage = (num: number | undefined) => {
                pageRow = num;
            }
            return (
                <Pagination
                    autoType={false}
                    type="complex"
                    total={100000}
                    page={100001}
                    changePage={changePage}
                    skipFunc={skipFunc}
                    changeRowsPerPage={changeRowsPerPage}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const refDom = container.querySelector(`.${$prefixCls}-pagination`)!;
            Object.defineProperty(refDom, 'offsetTop', {value: 100});
            const skipDom = container.querySelector('.skip-page-memo')!;
            Object.defineProperty(refDom, 'querySelector', {value: () => skipDom});
            Object.defineProperty(skipDom, 'offsetTop', {value: 130});
            window.dispatchEvent(new Event('resize'));
            setTimeout(() => {
                const btnList = container.querySelector('.pagination-btn-content')!;
                expect(btnList).not.toBeInTheDocument();
            }, 300)
            jest.advanceTimersByTime(300)
        })
    })
    it('custom', () => {
        let page: number | undefined;
        let pageRow: number | undefined;
        const Test = () => {
            const changePage = (num: number | undefined) => {
                page = num;
            }
            const skipFunc = (num: number | undefined) => {
                page = num;
            }
            const changeRowsPerPage = (num: number | undefined) => {
                pageRow = num;
            }
            return (
                <Pagination
                    type={['pager', 'jumper']}
                    flippingArrow={['prev', 'next']}
                    total={100000}
                    page={3}
                    changePage={changePage}
                    skipFunc={skipFunc}
                    changeRowsPerPage={changeRowsPerPage}
                />
            )
        }
        const {container} = render(<Test />);
        const sizesDom = container.querySelector('.total-num')!;
        expect(sizesDom).not.toBeInTheDocument();
    })
});
