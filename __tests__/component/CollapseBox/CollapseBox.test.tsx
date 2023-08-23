import React, {useState} from 'react';
import {render, fireEvent, act} from '@testing-library/react';
import CollapseBox from "../../../src/CollapseBox";
import Button from "../../../src/Button";
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('CollapseBox Component', () => {

    it('CollapseBox correctly', () => {
        const Test = () => {
            const [open, setOpen] = useState<boolean>(false);

            const clickBtn = () => {
                setOpen(!open);
            }
            return (
                <>
                    <Button onClick={clickBtn}>{open ? '收起' : '展开'}</Button>
                    <CollapseBox in={open}>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                        <div>折叠面板折叠面板折叠面板</div>
                    </CollapseBox>
                </>
            )
        }
        render(<Test />)
        const collapseboxwrapper = document.querySelector('.collapse-box-wrapper');
        jest.spyOn(collapseboxwrapper!, 'clientHeight', 'get').mockReturnValue(200);
        const hidden = document.querySelector(`.${$prefixCls}-collapse-box-hidden`);
        expect(hidden).toBeInTheDocument();
        act(() => {
            const button = document.querySelector('button');
            fireEvent.click(button!);
            setTimeout(() => {
                const entered = document.querySelector(`.${$prefixCls}-collapse-box-entered`);
                expect(entered).toBeInTheDocument();
            }, 300)
            jest.advanceTimersByTime(300);
            fireEvent.click(button!);
            setTimeout(() => {
                const hidden = document.querySelector(`.${$prefixCls}-collapse-box-hidden`);
                expect(hidden).toBeInTheDocument();
            }, 300)
            jest.advanceTimersByTime(300);
        })

    })
})
