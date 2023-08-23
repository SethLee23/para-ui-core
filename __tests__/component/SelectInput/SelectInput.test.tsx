import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import SelectInput from '../../../src/SelectInput';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('SelectInput Component', () => {
    it('SelectInput radio correctly', () => {
        let valCom: string = '';
        const Test = () => {
            const [valueRadio1, setValueRadio1] = useState<string>('');

            const changeRadio1 = (val: any, e: any) => {
                valCom = val;
                setValueRadio1(val);
            }

            return (
                <SelectInput
                    label="下拉输入"
                    placeholder="请选择"
                    value={valueRadio1}
                    onChange={changeRadio1}
                    showSelect={false}
                    className="demo"
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            const inputDom = document.querySelector(`.radio-search-outside`)!;
            fireEvent.change(inputDom, {target: {value: '123'}});
            setTimeout(() => {
                fireEvent.keyDown(inputDom, {keyCode: 13});
                expect(valCom).toBe('123');
            }, 300)
            jest.advanceTimersByTime(300)
        })
    })
    it('SelectInput check correctly', () => {
        let valCom: string[] = [];
        const Test = () => {
            const [valueCheck1, setValueCheck1] = useState<string[]>([]);

            const changeCheck1 = (val: any, e: any) => {
                valCom = val;
                setValueCheck1(val);
            }

            return (
                <SelectInput
                    label="下拉输入"
                    placeholder="请选择"
                    value={valueCheck1}
                    onChange={changeCheck1}
                    multiple={true}
                    showSelect={false}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            const inputDom = container.querySelector(`.check-search-outside`)!;
            fireEvent.change(inputDom, {target: {value: '123'}});
            setTimeout(() => {
                fireEvent.keyDown(inputDom, {keyCode: 13});
                expect(JSON.stringify(valCom)).toBe(JSON.stringify(['123']));
            }, 300)
            jest.advanceTimersByTime(300)
        })
    })
});
