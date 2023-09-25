import React, {useState} from 'react';
import {render, fireEvent, screen} from '@testing-library/react';
import InputNumber from '../../../src/InputNumber';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('InputNumber Component', () => {
    it('InputNumber correctly', () => {
        const Test = () => {
            return (
                <InputNumber
                    label={'数字输入框(上下加减)'}
                    defaultValue={10}
                />
            )
        }
        const {container} = render(<Test />);
        const labelDom = screen.getByText('数字输入框(上下加减)');
        expect(!!labelDom).toBe(true);
    });
    it('InputNumber btnMode', () => {
        const Test = () => {
            return (
                <InputNumber
                    label={'数字输入框(上下加减)'}
                    defaultValue={10}
                    btnMode={"none"}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-input-number-none`);
        expect(dom).toBeInTheDocument();
    });
    it('InputNumber required', () => {
        const Test = () => {
            return (
                <InputNumber
                    label={'数字输入框(上下加减)'}
                    placeholder="请输入"
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
        const placeholderDom = screen.getByText('请输入');
        expect(!!placeholderDom).toBe(true);
        fireEvent.click(placeholderDom);
        const addDom = container.querySelector(`.tb-btn-top`)!;
        fireEvent.mouseDown(addDom);
    });
    it('InputNumber error', () => {
        const Test = () => {
            return (
                <InputNumber
                    label={'数字输入框(上下加减)'}
                    placeholder="请输入"
                    error={true}
                    helperText={'请输入'}
                    labelMode={"inside"}
                />
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.${$prefixCls}-input-number-error`);
        expect(errorDom).toBeInTheDocument();
    })
    it('InputNumber help', () => {
        const Test = () => {
            return (
                <InputNumber
                    label={'数字输入框(上下加减)'}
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
    })
    it('InputNumber disabled', () => {
        let readOnlyVal: number = 15;
        let disabledVal: number = 15;
        let disabledAddVal: number = 15;
        let disabledReduceVal: number = 15;
        const Test = () => {
            return (
                <div>
                    <InputNumber
                        label={'数字输入框(上下加减)'}
                        placeholder="请输入"
                        readOnly={true}
                        className={'read-only-input-number'}
                        onChange={(val) => {
                            readOnlyVal = val;
                        }}
                    />
                    <InputNumber
                        label={'数字输入框(上下加减)'}
                        placeholder="请输入"
                        disabled={true}
                        disabledTooltip={{title: '禁用提示'}}
                        className={'disabled-input-number'}
                        onChange={(val) => {
                            disabledVal = val;
                        }}
                    />
                    <InputNumber
                        label={'数字输入框(上下加减)'}
                        placeholder="请输入"
                        disabledAdd={true}
                        className={'disabled-add-input-number'}
                        onChange={(val) => {
                            disabledAddVal = val;
                        }}
                    />
                    <InputNumber
                        label={'数字输入框(上下加减)'}
                        placeholder="请输入"
                        disabledReduce={true}
                        className={'disabled-reduce-input-number'}
                        onChange={(val) => {
                            disabledReduceVal = val;
                        }}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        const readOnlyAddDom = container.querySelector(`.read-only-input-number .tb-btn-top`)!;
        const readOnlyReduceDom = container.querySelector(`.read-only-input-number .tb-btn-bottom`)!;
        const placeholderDom = container.querySelector(`.read-only-input-number .input-number-label-placeholder`)!;
        fireEvent.click(placeholderDom);
        fireEvent.mouseDown(readOnlyAddDom);
        expect(readOnlyVal).toBe(15);
        fireEvent.mouseDown(readOnlyReduceDom);
        expect(readOnlyVal).toBe(15);

        const disabledAddDom = container.querySelector(`.disabled-input-number .tb-btn-top`)!;
        const disabledReduceDom = container.querySelector(`.disabled-input-number .tb-btn-bottom`)!;
        fireEvent.mouseDown(disabledAddDom);
        expect(disabledVal).toBe(15);
        fireEvent.mouseDown(disabledReduceDom);
        expect(disabledVal).toBe(15);

        const disabledAddAddDom = container.querySelector(`.disabled-add-input-number .tb-btn-top`)!;
        fireEvent.mouseDown(disabledAddAddDom);
        expect(disabledAddVal).toBe(15);

        const disabledReduceReduceDom = container.querySelector(`.disabled-reduce-input-number .tb-btn-bottom`)!;
        fireEvent.mouseDown(disabledReduceReduceDom);
        expect(disabledReduceVal).toBe(15);
    })
    it('InputNumber onChange', () => {
        let valCom: number = 15;
        const Test = () => {
            const [val, setVal] = useState<number>(15);
            const change = (val: number) => {
                valCom = val;
                setVal(val);
            }
            return (
                <InputNumber
                    label={'数字输入框(上下加减)'}
                    placeholder="请输入"
                    value={val}
                    onChange={change}
                    onBlur={() => {
                    }}
                    onFocus={() => {
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const addDom = container.querySelector(`.tb-btn-top`)!;
        fireEvent.mouseDown(addDom);
        expect(valCom).toBe(16);
        const reduceDom = container.querySelector(`.tb-btn-bottom`)!;
        fireEvent.mouseDown(reduceDom);
        expect(valCom).toBe(15);
        const input = container.querySelector('input')!;
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: 11}});
        fireEvent.blur(input);
        expect(valCom).toBe(11);
    })
    it('InputNumber min max', () => {
        let valCom: number = 15;
        const Test = () => {
            const [val, setVal] = useState<number>(2);
            const change = (val: number) => {
                valCom = val;
                setVal(val);
            }
            return (
                <InputNumber
                    label={'数字输入框(上下加减)'}
                    placeholder="请输入"
                    min={1}
                    max={3}
                    value={val}
                    onChange={change}
                />
            )
        }
        const {container} = render(<Test />);
        const addDom = container.querySelector(`.tb-btn-top`)!;
        fireEvent.mouseDown(addDom);
        fireEvent.mouseDown(addDom);
        fireEvent.mouseDown(addDom);
        fireEvent.mouseDown(addDom);
        expect(valCom).toBe(3);
        const reduceDom = container.querySelector(`.tb-btn-bottom`)!;
        fireEvent.mouseDown(reduceDom);
        fireEvent.mouseDown(reduceDom);
        fireEvent.mouseDown(reduceDom);
        fireEvent.mouseDown(reduceDom);
        expect(valCom).toBe(1);
    })
});
