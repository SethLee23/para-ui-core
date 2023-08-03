import React from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import AutoBox from '../../../src/AutoBox';
import Button from "../../../src/Button";

export function isTooltipOpen() {
    const tooltipEle = document.querySelector('.component-popover');
    return tooltipEle && !tooltipEle.classList.contains('component-popover-hidden')
}

describe('AutoTips Component', () => {
    it('renders correctly', () => {
        const list = [
            <Button>按钮1</Button>,
            <Button>按钮2</Button>,
            <Button>按钮3</Button>,
            <Button>按钮4</Button>,
            <Button>按钮5</Button>,
        ]
        render(<AutoBox list={list} />);
        const button5 = screen.getByText(/按钮5/);
        expect(button5).toBeInTheDocument();
    });
    it('Window change', () => {
        const list = [
            <Button>按钮1</Button>,
            <Button>按钮2</Button>,
            <Button>按钮3</Button>,
            <Button>按钮4</Button>,
            <Button>按钮5</Button>,
        ]
        act(() => {
            render(<AutoBox list={list} className={'test-autobox'} />);
        });

        const comDom = document.querySelector('.test-autobox')

        jest.spyOn(comDom!, 'scrollWidth', 'get').mockReturnValue(200);
        jest.spyOn(comDom!, 'clientWidth', 'get').mockReturnValue(100);

        // 初始状态下，不应该显示 "more" 元素
        const moreDom = document.querySelector('.auto-box-more');
        expect(moreDom).toBeNull();

        // 触发 resize 事件
        act(() => {
            window.dispatchEvent(new Event('resize'));
            setTimeout(() => {
                // 断言是否正确地显示 "more" 元素
                const moreDomShow = document.querySelector('.auto-box-more');
                expect(moreDomShow).toBeInTheDocument();
            }, 300)
            jest.advanceTimersByTime(300);
        });
    });
    it('Specify the number of renderings', () => {
        const list = [
            <Button>按钮1</Button>,
            <Button>按钮2</Button>,
            <Button>按钮3</Button>,
            <Button>按钮4</Button>,
            <Button>按钮5</Button>,
        ]
        const {container} = render(<AutoBox list={list} showNum={3} />);
        const button1 = screen.getByText(/按钮1/);
        const button2 = screen.getByText(/按钮2/);
        const button3 = screen.getByText(/按钮3/);
        const button4 = screen.queryByText(/按钮4/);
        const button5 = screen.queryByText(/按钮5/);
        expect(button1).toBeInTheDocument();
        expect(button2).toBeInTheDocument();
        expect(button3).toBeInTheDocument();
        expect(button4).toBeNull();
        expect(button5).toBeNull();
        const moreDom = container.querySelector('.auto-box-more');
        fireEvent.click(moreDom!);
        expect(isTooltipOpen()).toBeTruthy();
        fireEvent.click(moreDom!);
        expect(isTooltipOpen()).toBeFalsy();
    });
    it('Customize more', () => {
        const list = [
            <Button>按钮1</Button>,
            <Button>按钮2</Button>,
            <Button>按钮3</Button>,
            <Button>按钮4</Button>,
            <Button>按钮5</Button>,
        ]
        render(<AutoBox
            list={list}
            className="auto-box-demo"
            showNum={3}
            moreCustomize={<Button>更多</Button>}
        />);
        const button5 = screen.getByText(/更多/);
        expect(button5).toBeInTheDocument();
    });
});
