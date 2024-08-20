import React, {useState} from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import RangeInput from '../../../src/RangeInput';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('RangeInput Component', () => {
    it('RangeInput correctly', () => {
        const Test = () => {
            return (
                <RangeInput
                    className={'range-input-test'}
                    style={{}}
                    label="范围输入框"
                    placeholder="请输入"
                    unit={'次'}
                    separator={'-'}
                    defaultValue={[1, 2]}
                />
            )
        }
        render(<Test />);
        const labelDom = screen.getByText('范围输入框');
        expect(!!labelDom).toBe(true);
        const inputDom = document.querySelector('input:first-child') as any;
        expect(inputDom.value).toBe('1');
    })
    it('RangeInput required', () => {
        const Test = () => {
            return (
                <RangeInput
                    label="范围输入框"
                    placeholder={['请输入', '请输入']}
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
    })
    it('RangeInput disabled', () => {
        const Test = () => {
            return (
                <RangeInput
                    label="范围输入框"
                    placeholder="请输入"
                    disabled={true}
                    disabledTooltip={{title: '禁用提示'}}
                />
            )
        }
        const {container} = render(<Test />);
        const disabledDom = document.querySelector(`.${$prefixCls}-range-input-disabled`);
        expect(disabledDom).toBeInTheDocument();
    })
    it('RangeInput error', () => {
        const Test = () => {
            return (
                <RangeInput
                    label="范围输入框"
                    placeholder="请输入"
                    error={true}
                    helperText={'请输入'}
                    disabled={[true, false]}
                />
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.${$prefixCls}-range-input-error`);
        expect(errorDom).toBeInTheDocument();
    })
    it('RangeInput help', () => {
        const Test = () => {
            return (
                <RangeInput
                    label="范围输入框"
                    placeholder="请输入"
                    labelTooltip={{
                        tooltip: '帮助提示',
                        className: 'help-tooltip'
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const helpDom = container.querySelector(`.${$prefixCls}-help`);
        expect(helpDom).toBeInTheDocument();
        const inputDom = container.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: 11}});
    })
    it('RangeInput onChange', () => {
        let val: [number | null, number | null] = [null, null];
        let isFocus: boolean = false;
        const Test = () => {
            const [value, setValue] = useState<[number | null, number | null]>([null, null]);
            return (
                <RangeInput
                    label="范围输入框"
                    placeholder="请输入"
                    warningMessage="范围中后面的数字不能小于前面的"
                    warnTime={2000}
                    value={value}
                    onChange={(valC) => {
                        val = valC;
                        setValue(valC);
                    }}
                    onFocus={() => {
                        isFocus = true;
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const inputDom = container.querySelector('input')!;
        fireEvent.focus(inputDom);
        expect(isFocus).toBe(true);
        fireEvent.change(inputDom, {target: {value: 11}});

        const inputDom1 = container.querySelectorAll('input')[1]!;
        fireEvent.focus(inputDom1);
        fireEvent.change(inputDom1, {target: {value: 15}});

        expect(JSON.stringify(val)).toBe(JSON.stringify([11, 15]));

        const inputDom2 = container.querySelectorAll('input')[1]!;
        fireEvent.focus(inputDom2);
        fireEvent.change(inputDom2, {target: {value: 1}});
        fireEvent.blur(inputDom2);
        expect(JSON.stringify(val)).toBe(JSON.stringify([11, null]));
    })
});
