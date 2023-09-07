import React, {useState} from 'react';
import {render, fireEvent, screen, act} from '@testing-library/react';
import SingleBox from '../../../src/SingleBox';
import {$prefixCls} from '../../../src/GlobalContext/constant';
import {sleep} from "../../utils";

describe('SingleBox Component', () => {
    it('SingleBox correctly', () => {
        const Test = () => {
            return (
                <SingleBox
                    label={'单值框'}
                />
            )
        }
        const {container} = render(<Test />);
        const label = screen.getByText('单值框');
        expect(label).toBeInTheDocument();
    });
    it('SingleBox required', () => {
        const Test = () => {
            return (
                <SingleBox
                    label={'单值框'}
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
    });
    it('SingleBox help', () => {
        const Test = () => {
            return (
                <SingleBox
                    label={'单值框'}
                    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line', className: 'single-box-demo'}}
                />
            )
        }
        const {container} = render(<Test />);
        const helpDom = container.querySelector(`.${$prefixCls}-help`);
        expect(helpDom).toBeInTheDocument();
    });
    it('SingleBox error', () => {
        const Test = () => {
            return (
                <div>
                    <SingleBox
                        label={'单值框'}
                        helperText={'请输入'}
                        className={'error'}
                    />
                    <SingleBox
                        label={'单值框(指定错误)'}
                        helperText={['请输入']}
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
    it('SingleBox disabled', () => {
        const Test = () => {
            return (
                <SingleBox
                    label={'单值框'}
                    disabled={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-single-box-disabled`)!;
        expect(dom).toBeInTheDocument();
    });
    it('SingleBox onChange', async () => {
        let valCom: string[] = [];
        const Test = () => {
            const [val, setVal] = useState<string[]>([])
            const change = (str: string[]) => {
                valCom = str;
                setVal(str)
            }
            const fetchSuggestions = (val: string, cb: any) => {
                const arr: any = [{label: '嘻嘻', value: '嘻嘻'}, '2', '哈哈', '派拉软件', '123', '1123123'];
                cb(arr);
            }
            return (
                <SingleBox
                    label={'单值框'}
                    value={val}
                    onChange={change}
                    fetchSuggestions={fetchSuggestions}
                />
            )
        }
        const {container} = render(<Test />);
        await act(async () => {
            const addBox = container.querySelector('.single-box-add')!;
            fireEvent.click(addBox);
            await sleep(300);
            const input = container.querySelector('.single-box-content-item input')!;
            fireEvent.change(input, {target: {value: '111'}});
            expect(JSON.stringify(valCom)).toBe(JSON.stringify(['111']));
            fireEvent.change(input, {target: {value: ''}});
            fireEvent.focus(input);
            await sleep(300);
            // 模拟键盘向下
            fireEvent.keyDown(input, {keyCode: 40});
            // 模拟键盘回车
            fireEvent.keyDown(input, {keyCode: 13});
            expect(JSON.stringify(valCom)).toBe(JSON.stringify(['嘻嘻']));
            const del = container.querySelector('.del-box')!;
            fireEvent.click(del);
            expect(JSON.stringify(valCom)).toBe(JSON.stringify([]));
        })
    })
});
