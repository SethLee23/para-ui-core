import React from 'react';
import {render, screen, waitFor, fireEvent, act} from '@testing-library/react';
import AutoTips, {AutoTipsMultiline} from '../../../src/AutoTips';

export const mockComponentWidth = (componentRef: any, width: number) => {
    jest.spyOn(componentRef, 'clientWidth', 'get').mockReturnValue(width);
};

export function isTooltipOpen() {
    const tooltipEle = document.querySelector('.component-tooltip');
    return tooltipEle && !tooltipEle.classList.contains('component-tooltip-hidden')
}

describe('AutoTips Component', () => {
    test('renders correctly', () => {
        render(<AutoTips arrow={true} className={'my-component'} style={{fontSize: '12px'}} interactive={false}>Test Content</AutoTips>);
        const component = screen.getByText(/Test Content/);
        expect(component).toBeInTheDocument();
    });

    test('tooltip text changes on mouse hover', async () => {
        // Hover over the component to trigger the tooltip
        await act(async () => {
            render(
                <div id="my-component">
                    <AutoTips tips={'Test Tips'}>Test ContentTest ContentTest Content</AutoTips>
                </div>
            );
            Object.defineProperty(document.querySelector('#my-component > div'), 'getBoundingClientRect', {value: () => ({width: 100})});
            Object.defineProperty(document.querySelector('#my-component .auto-tips-content'), 'getBoundingClientRect', {value: () => ({width: 110})});

            const myComponentElement = document.querySelector('#my-component .auto-tips-content');
            fireEvent.mouseOver(myComponentElement!);

            /*await waitFor(() => {
                console.log(isTooltipOpen(), 1)
                expect(isTooltipOpen()).toBeTruthy();
            }, );

            fireEvent.mouseOut(myComponentElement!);
            await waitFor(() => {
                console.log(isTooltipOpen(), 2)
                expect(isTooltipOpen()).toBeFalsy();
            });*/

            setTimeout(() => {
                expect(isTooltipOpen()).toBeTruthy();
            }, 300)

            jest.advanceTimersByTime(300);

            fireEvent.mouseOut(myComponentElement!);
            setTimeout(() => {
                expect(isTooltipOpen()).toBeFalsy();
            }, 300)
            jest.advanceTimersByTime(300);
        })
    });

    test('Correct rendering of multiple lines', () => {
        const testContent = 'Test ContentTest';
        render(
            <div style={{width: '10px'}}>
                <AutoTipsMultiline line={3}>{testContent}</AutoTipsMultiline>
            </div>
        );
        const component = screen.getByText(testContent);
        expect(component).toBeInTheDocument();
    });

    test('Changes to Tooltip Multiline Text During Mouse Hover', async () => {
        act(() => {
            render(
                <div style={{width: '100px'}} id="my-component">
                    <AutoTipsMultiline
                        line={3}>超出超出超出超出超出超出超出超出超出超出超出超出超出超出超出超出超出超出超出超出</AutoTipsMultiline>
                </div>
            );
            Object.defineProperty(HTMLSpanElement.prototype, 'offsetWidth', {value: 12});
            Object.defineProperty(document.querySelector('#my-component > div'), 'clientWidth', {value: 100});

            const myComponentElement = document.querySelector('#my-component .auto-tips-multiline-content-box');
            fireEvent.mouseOver(myComponentElement!);

            setTimeout(() => {
                expect(isTooltipOpen()).toBeTruthy();
            }, 300)

            jest.advanceTimersByTime(300);

            fireEvent.mouseOut(myComponentElement!);
            setTimeout(() => {
                expect(isTooltipOpen()).toBeFalsy();
            }, 300)
            jest.advanceTimersByTime(300);
        })
    });
});
