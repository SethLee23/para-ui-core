import React from 'react';
import {render, screen, fireEvent, waitFor, act} from '@testing-library/react';
import AutoTips, {AutoTipsMultiline} from '../../../src/AutoTips';

export function isTooltipOpen() {
    const tooltipEle = document.querySelector('.component-tooltip');
    return  tooltipEle && !tooltipEle.classList.contains('component-tooltip-hidden')
}
export async function waitFakeTimer(advanceTime = 1000, times = 1) {
    for (let i = 0; i < times; i += 1) {
        // eslint-disable-next-line no-await-in-loop
        await act(async () => {
            await Promise.resolve();

            if (advanceTime > 0) {
                jest.advanceTimersByTime(advanceTime);
            } else {
                jest.runAllTimers();
            }
        });
    }
}

describe('AutoTips', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });
    afterEach(() => {
        jest.useRealTimers();
        jest.clearAllTimers();
    });
    it('should show tooltip when mouse hover', async () => {

        const { getByTestId } = render(
            <div style={{width: '30px'}}  data-testid='autotips-id'>
                <AutoTips>文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本文本</AutoTips>
            </div>
        );


       /* const divElement = getByTestId('autotips-id').querySelector('.auto-tips-content');
        fireEvent.mouseEnter(divElement!)
        await waitFakeTimer(300)
        expect(isTooltipOpen()).toBeTruthy();

        fireEvent.mouseLeave(divElement!)
        await waitFakeTimer(300)
        expect(isTooltipOpen()).toBeFalsy();*/
    });

});
