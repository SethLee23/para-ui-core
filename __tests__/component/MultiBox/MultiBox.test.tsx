import React, {useState} from 'react';
import {render, fireEvent, screen, act} from '@testing-library/react';
import MultiBox from '../../../src/MultiBox';
import {$prefixCls} from '../../../src/GlobalContext/constant';
import {sleep} from "../../utils";

describe('MultiBox Component', () => {
    it('MultiBox correctly', () => {
        const Test = () => {
            return (
                <MultiBox
                    label={'多值框'}
                />
            )
        }
        const {container} = render(<Test />);
        const label = screen.getByText('多值框');
        expect(label).toBeInTheDocument();
    });
    it('MultiBox required', () => {
        const Test = () => {
            return (
                <MultiBox
                    label={'多值框'}
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
    });
    it('MultiBox help', () => {
        const Test = () => {
            return (
                <MultiBox
                    label={'多值框'}
                    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line', className: '123'}}
                />
            )
        }
        const {container} = render(<Test />);
        const helpDom = container.querySelector(`.${$prefixCls}-help`);
        expect(helpDom).toBeInTheDocument();
    });
    it('MultiBox error', () => {
        const Test = () => {
            return (
                <div>
                    <MultiBox
                        label={'多值框'}
                        helperText={'请输入'}
                        className={'error'}
                    />
                    <MultiBox
                        label={'多值框(指定错误)'}
                        helperText={[{label: '请输入'}]}
                        defaultValue={['']}
                        className={'error-obj'}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.error .${$prefixCls}-helper-text`);
        expect(errorDom).toBeInTheDocument();
        const errorDom1 = container.querySelector(`.error-obj .${$prefixCls}-helper-text`);
        expect(errorDom1).toBeInTheDocument();
    });
    it('MultiBox disabled', () => {
        const Test = () => {
            return (
                <MultiBox
                    label={'多值框'}
                    disabled={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-multi-box-disabled`)!;
        expect(dom).toBeInTheDocument();
    });
    it('MultiBox onChange', async () => {
        let valCom: Object[] = [];
        const Test = () => {
            const [val, setVal] = useState<Object[]>([])
            const change = (str: Object[]) => {
                valCom = str;
                setVal(str)
            }
            const fetchSuggestions = (val: string, cb: any) => {
                const arr: any = [{label: '嘻嘻', value: '嘻嘻'}, '2', '哈哈', '派拉软件', '123', '1123123'];
                cb(arr);
            }
            return (
                <MultiBox
                    label={'单值框'}
                    value={val}
                    onChange={change}
                    replaceFields={{}}
                    fetchSuggestionsKey={fetchSuggestions}
                    fetchSuggestionsValue={fetchSuggestions}
                />
            )
        }
        const {container} = render(<Test />);
        await act(async () => {
            const addBox = container.querySelector('.multi-box-add')!;
            fireEvent.click(addBox);
            await sleep(300);
            const keyDom = container.querySelector('.multi-box-content-item-input > .multi-box-text-field:first-child input')!;
            fireEvent.focus(keyDom);
            await sleep(300);
            // 模拟键盘向下
            fireEvent.keyDown(keyDom, {keyCode: 40});
            // 模拟键盘回车
            fireEvent.keyDown(keyDom, {keyCode: 13});
            const valDom = container.querySelector('.multi-box-content-item-input > .multi-box-text-field:last-child input')!;
            fireEvent.change(valDom, {target: {value: '111'}});
            expect(JSON.stringify(valCom)).toBe(JSON.stringify([{label: '嘻嘻', value: '111'}]));
            const del = container.querySelector('.del-box')!;
            fireEvent.click(del);
            expect(JSON.stringify(valCom)).toBe(JSON.stringify([]));
        })
    })
});
