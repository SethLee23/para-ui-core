import React from 'react';
import {render, fireEvent, act} from '@testing-library/react';
import CollapseLayout from "../../../src/CollapseLayout";
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('CollapseLayout Component', () => {
    it('CollapseLayout correctly left', () => {
        const {container} = render(
            <CollapseLayout
                zoomLength={300}
                spacing={0}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%'}}>
                        展开收缩容器
                    </div>
                }
            />
        )
        const collapseLayout = container.querySelector(`.${$prefixCls}-collapse-layout-left`);
        Object.defineProperty(collapseLayout!, 'getBoundingClientRect', {value: () => ({width: 800})});
        expect(collapseLayout).toBeInTheDocument();
        const displayDOm = container.querySelector(`.collapse-layout-display`)! as any;
        Object.defineProperty(displayDOm!, 'getBoundingClientRect', {value: () => ({width: 300})});
        const lineDom = container.querySelector('.drag-line');
        const event = new MouseEvent('mousedown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event, 'pageX', {value: 300});
        fireEvent(lineDom!, event);
        const moveDom = container.querySelector(`.${$prefixCls}-collapse-layout-move`);
        expect(moveDom).toBeInTheDocument();
        const event1 = new MouseEvent('mousemove', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event1, 'pageX', {value: 350});
        fireEvent(window!, event1);
        const displayWidth = displayDOm.style.width;
        expect(displayWidth).toBe('350px');
        fireEvent.mouseUp(window!);
        const upDom = container.querySelector(`.${$prefixCls}-collapse-layout-move`);
        expect(upDom).not.toBeInTheDocument();
        const switchBtn = container.querySelector(`.switch-btn`);
        fireEvent.click(switchBtn!);
        const openDom = container.querySelector(`.${$prefixCls}-collapse-layout-true`);
        expect(openDom).toBeInTheDocument();
        fireEvent.click(switchBtn!);
        const closeDom = container.querySelector(`.${$prefixCls}-collapse-layout-false`);
        expect(closeDom).toBeInTheDocument();
    })
    it('CollapseLayout correctly right', () => {
        const {container} = render(
            <CollapseLayout
                type={'right'}
                zoomLength={300}
                spacing={0}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%'}}>
                        展开收缩容器
                    </div>
                }
            />
        )
        const collapseLayout = container.querySelector(`.${$prefixCls}-collapse-layout-right`);
        Object.defineProperty(collapseLayout!, 'getBoundingClientRect', {value: () => ({width: 800})});
        expect(collapseLayout).toBeInTheDocument();
        const displayDOm = container.querySelector(`.collapse-layout-display`)! as any;
        Object.defineProperty(displayDOm!, 'getBoundingClientRect', {value: () => ({width: 300})});
        const lineDom = container.querySelector('.drag-line');
        const event = new MouseEvent('mousedown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event, 'pageX', {value: 300});
        fireEvent(lineDom!, event);
        const moveDom = container.querySelector(`.${$prefixCls}-collapse-layout-move`);
        expect(moveDom).toBeInTheDocument();
        const event1 = new MouseEvent('mousemove', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event1, 'pageX', {value: 350});
        fireEvent(window!, event1);
        const displayWidth = displayDOm.style.width;
        expect(displayWidth).toBe('250px');
        fireEvent.mouseUp(window!);
        const upDom = container.querySelector(`.${$prefixCls}-collapse-layout-move`);
        expect(upDom).not.toBeInTheDocument();
        const switchBtn = container.querySelector(`.switch-btn`);
        fireEvent.click(switchBtn!);
        const openDom = container.querySelector(`.${$prefixCls}-collapse-layout-true`);
        expect(openDom).toBeInTheDocument();
        fireEvent.click(switchBtn!);
        const closeDom = container.querySelector(`.${$prefixCls}-collapse-layout-false`);
        expect(closeDom).toBeInTheDocument();
    })
    it('CollapseLayout correctly top', () => {
        const {container} = render(
            <CollapseLayout
                type={'top'}
                zoomLength={300}
                spacing={0}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%'}}>
                        展开收缩容器
                    </div>
                }
            />
        )
        const collapseLayout = container.querySelector(`.${$prefixCls}-collapse-layout-top`);
        Object.defineProperty(collapseLayout!, 'getBoundingClientRect', {value: () => ({height: 800})});
        expect(collapseLayout).toBeInTheDocument();
        const displayDOm = container.querySelector(`.collapse-layout-display`)! as any;
        Object.defineProperty(displayDOm!, 'getBoundingClientRect', {value: () => ({height: 300})});
        const lineDom = container.querySelector('.drag-line');
        const event = new MouseEvent('mousedown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event, 'pageY', {value: 300});
        fireEvent(lineDom!, event);
        const moveDom = container.querySelector(`.${$prefixCls}-collapse-layout-move`);
        expect(moveDom).toBeInTheDocument();
        const event1 = new MouseEvent('mousemove', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event1, 'pageY', {value: 350});
        fireEvent(window!, event1);
        const displayHeight = displayDOm.style.height;
        expect(displayHeight).toBe('350px');
        fireEvent.mouseUp(window!);
        const upDom = container.querySelector(`.${$prefixCls}-collapse-layout-move`);
        expect(upDom).not.toBeInTheDocument();
        const switchBtn = container.querySelector(`.switch-btn`);
        fireEvent.click(switchBtn!);
        const openDom = container.querySelector(`.${$prefixCls}-collapse-layout-true`);
        expect(openDom).toBeInTheDocument();
        fireEvent.click(switchBtn!);
        const closeDom = container.querySelector(`.${$prefixCls}-collapse-layout-false`);
        expect(closeDom).toBeInTheDocument();
    })
    it('CollapseLayout correctly bottom', () => {
        const {container} = render(
            <CollapseLayout
                type={'bottom'}
                zoomLength={300}
                spacing={0}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%'}}>
                        展开收缩容器
                    </div>
                }
            />
        )
        const collapseLayout = container.querySelector(`.${$prefixCls}-collapse-layout-bottom`);
        Object.defineProperty(collapseLayout!, 'getBoundingClientRect', {value: () => ({height: 800})});
        expect(collapseLayout).toBeInTheDocument();
        const displayDOm = container.querySelector(`.collapse-layout-display`)! as any;
        Object.defineProperty(displayDOm!, 'getBoundingClientRect', {value: () => ({height: 300})});
        const lineDom = container.querySelector('.drag-line');
        const event = new MouseEvent('mousedown', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event, 'pageY', {value: 300});
        fireEvent(lineDom!, event);
        const moveDom = container.querySelector(`.${$prefixCls}-collapse-layout-move`);
        expect(moveDom).toBeInTheDocument();
        const event1 = new MouseEvent('mousemove', {
            bubbles: true,
            cancelable: true,
        });
        Object.defineProperty(event1, 'pageY', {value: 350});
        fireEvent(window!, event1);
        const displayHeight = displayDOm.style.height;
        expect(displayHeight).toBe('250px');
        fireEvent.mouseUp(window!);
        const upDom = container.querySelector(`.${$prefixCls}-collapse-layout-move`);
        expect(upDom).not.toBeInTheDocument();
        const switchBtn = container.querySelector(`.switch-btn`);
        fireEvent.click(switchBtn!);
        const openDom = container.querySelector(`.${$prefixCls}-collapse-layout-true`);
        expect(openDom).toBeInTheDocument();
        fireEvent.click(switchBtn!);
        const closeDom = container.querySelector(`.${$prefixCls}-collapse-layout-false`);
        expect(closeDom).toBeInTheDocument();
    })
    it('CollapseLayout correctly open', () => {
        const {container} = render(
            <CollapseLayout
                open={true}
                zoomLength={300}
                spacing={0}
                defaultContent={
                    <div style={{height: '100%'}}>
                        默认自适应容器
                    </div>
                }
                displayContent={
                    <div style={{height: '100%'}}>
                        展开收缩容器
                    </div>
                }
            />
        )
        const openDom = container.querySelector(`.${$prefixCls}-collapse-layout-true`);
        expect(openDom).toBeInTheDocument();
    })
})
