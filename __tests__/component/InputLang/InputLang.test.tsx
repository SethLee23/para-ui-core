import React, {useState} from 'react';
import {render, fireEvent, screen, act} from '@testing-library/react';
import InputLang from '../../../src/InputLang';
import {$prefixCls} from '../../../src/GlobalContext/constant';
import {sleep} from "../../utils";

describe('InputLang Component', () => {
    it('InputLang correctly', () => {
        const Test = () => {
            return (
                <InputLang
                    label={'国际化'}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                />
            )
        }
        const {container} = render(<Test />);
        const label = screen.getByText('国际化');
        const placeholder = screen.getByText('请输入翻译内容');
        expect(label).toBeInTheDocument();
        expect(placeholder).toBeInTheDocument();
    });
    it('InputLang required', () => {
        const Test = () => {
            return (
                <InputLang
                    label={'国际化'}
                    required={true}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                    defaultValue={{zh: '123'}}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
        const inputDom = container.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: '123'}});
    });
    it('InputLang help', () => {
        const Test = () => {
            return (
                <InputLang
                    label={'国际化'}
                    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
                />
            )
        }
        const {container} = render(<Test />);
        const helpDom = container.querySelector(`.${$prefixCls}-help`);
        expect(helpDom).toBeInTheDocument();
    });
    it('InputLang error', () => {
        const Test = () => {
            return (
                <InputLang
                    label={'国际化'}
                    error={true}
                    helperText={'请输入'}
                />
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.${$prefixCls}-input-lang-error`);
        expect(errorDom).toBeInTheDocument();
    });
    it('InputLang disabled', () => {
        const Test = () => {
            return (
                <InputLang
                    label={'国际化'}
                    error={true}
                    helperText={'请输入'}
                    disabled={true}
                    disabledTooltip={{title: '禁用提示'}}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-text-field-disabled`)!;
        expect(dom).toBeInTheDocument();
    });
    it('InputLang disabledAdd', async () => {
        const Test = () => {
            return (
                <InputLang
                    label={'国际化'}
                    error={true}
                    helperText={'请输入'}
                    defaultValue={{zh: '1', en: '1'}}
                    disabledAdd={true}
                    disabledKey={true}
                />
            )
        }
        const {container} = render(<Test />);
        await act(async () => {
            const rightIcon = container.querySelector('.right-icon');
            fireEvent.click(rightIcon!);
            await sleep(300);
            const dom = document.querySelector(`.${$prefixCls}-input-lang-popover-disabled-add`);
            expect(dom).toBeInTheDocument();
        })
    });
    it('InputLang disabledDelete', async () => {
        const Test = () => {
            return (
                <InputLang
                    label={'国际化'}
                    error={true}
                    helperText={'请输入'}
                    disabledDelete={true}
                    defaultValue={{zh: '1', en: '1'}}
                    disabledKey={['zh', 'en']}
                />
            )
        }
        const {container} = render(<Test />);
        await act(async () => {
            const rightIcon = container.querySelector('.right-icon');
            fireEvent.click(rightIcon!);
            await sleep(300);
            const dom = document.querySelector(`.${$prefixCls}-input-lang-popover-disabled-delete`);
            expect(dom).toBeInTheDocument();
        })
    });
    it('InputLang onChange', async () => {
        let valCom: any = {}
        const Test = () => {
            const [val, setValue] = useState<any>({zh: ''})
            const change = (val: any) => {
                valCom = val;
                setValue(val)
            }
            return (
                <InputLang
                    label={'国际化'}
                    placeholder={'请输入翻译内容'}
                    placeholderKey={'请输入语种'}
                    langList={[{label: '中文', value: 'zh'}, {label: '英文', value: 'en'}]}
                    defaultLang={'zh'}
                    value={val}
                    onChange={change}
                />
            )
        }
        const {container} = render(<Test />);
        await act(async () => {
            const placeholderDom = container.querySelector('.text-field-label-placeholder')!;
            fireEvent.click(placeholderDom);
            const inputDom = container.querySelector('input')!;
            fireEvent.change(inputDom, {target: {value: '123'}});
            expect(JSON.stringify(valCom)).toBe(JSON.stringify({zh: '123'}));
            const rightIcon = container.querySelector('.right-icon');
            fireEvent.click(rightIcon!);
            await sleep(300);
            const addBox = document.querySelector('.multi-box-add')!;
            fireEvent.click(addBox);
            const keyDom = document.querySelector('.multi-box-content-item-input > .multi-box-text-field:first-child input')!;
            fireEvent.focus(keyDom);
            await sleep(300);
            // 模拟键盘向下
            fireEvent.keyDown(keyDom, {keyCode: 40});
            // 模拟键盘回车
            fireEvent.keyDown(keyDom, {keyCode: 13});
            const valDom = document.querySelector('.multi-box-content-item-input > .multi-box-text-field:last-child input')!;
            fireEvent.change(valDom, {target: {value: '111'}});
            fireEvent.click(inputDom);
            await sleep(300);
            expect(JSON.stringify(valCom)).toBe(JSON.stringify({zh: '123', en: '111'}));

        })
    });
});
