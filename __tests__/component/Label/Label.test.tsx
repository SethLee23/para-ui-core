import React from 'react';
import {render, fireEvent, screen} from '@testing-library/react';
import Label from '../../../src/Label';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('Label Component', () => {
    it('Label correctly', () => {
        const Test = () => {
            return (
                <Label
                    label={'标题'}
                    className={'label-demo'}
                />
            )
        }
        const {container} = render(<Test />);
        const label = screen.getByText('标题');
        expect(label).toBeInTheDocument();
    });
    it('Label required', () => {
        const Test = () => {
            return (
                <Label
                    label={'标题'}
                    labelSign={'1'}
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
    });
    it('Label help', () => {
        const Test = () => {
            return (
                <Label
                    label={'标题'}
                    helpClassName={'help-demo'}
                    tooltip={'帮组提示'}
                />
            )
        }
        const {container} = render(<Test />);
        const helpDom = container.querySelector(`.${$prefixCls}-label-tooltip`);
        expect(helpDom).toBeInTheDocument();
    });
    it('Label tooltipType', () => {
        const Test = () => {
            return (
                <Label
                    label={'标题'}
                    tooltipType={'line'}
                    required={true}
                    labelSign={'1'}
                />
            )
        }
        const {container} = render(<Test />);
        const lineDom = container.querySelector(`.${$prefixCls}-label-line`);
        expect(lineDom).toBeInTheDocument();
    });
    it('Label onClick', () => {
        let clickBol: boolean = false;
        const Test = () => {
            return (
                <Label
                    label={'标题'}
                    onClick={() => {
                        clickBol = true;
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const labelDom = container.querySelector(`.${$prefixCls}-label`)!;
        fireEvent.click(labelDom);
        expect(clickBol).toBe(true);
    });
});
