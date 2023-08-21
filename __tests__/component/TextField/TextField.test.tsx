import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import TextField from '../../../src/TextField';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('TextField Component', () => {
    it('TextField correctly', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    defaultValue={'123'}
                />
            )
        }
        render(<Test />);
        const labelDom = screen.getByText('输入框');
        expect(!!labelDom).toBe(true);
        const inputDom = document.querySelector('input')!;
        expect(inputDom.value).toBe('123');
    })
    it('TextField required', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
        const placeholderDom = screen.getByText('请输入用户名');
        expect(!!placeholderDom).toBe(true);
    })
    it('TextField disabled', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    disabled={true}
                    disabledTip={'禁用'}
                />
            )
        }
        const {container} = render(<Test />);
        const disabledDom = document.querySelector(`.${$prefixCls}-text-field-disabled`);
        expect(disabledDom).toBeInTheDocument();
        const placeholderDom = container.querySelector('.text-field-label-placeholder')!;
        fireEvent.click(placeholderDom);
        expect(!!placeholderDom).toBe(true);
    })
    it('TextField error', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    disabled={true}
                    error={true}
                    helperText={'请输入'}
                />
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.${$prefixCls}-text-field-error`);
        expect(errorDom).toBeInTheDocument();
    })
    it('TextField help', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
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
    it('TextField password', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    type={"password"}
                    autoComplete={'new-password'}
                />
            )
        }
        const {container} = render(<Test />);
        const passwordDom = container.querySelector('input[type="password"]');
        expect(!!passwordDom).toBe(true);
        const rightIcon = container.querySelector('.right-icon');
        fireEvent.click(rightIcon!);
        const input1 = container.querySelector('input[type="text"]');
        expect(!!input1).toBe(true);
        fireEvent.click(rightIcon!);
        const input2 = container.querySelector('input[type="password"]');
        expect(!!input2).toBe(true);
    })
    it('TextField rightIcon', () => {
        let flag: boolean = false;
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    rightIcon={'123'}
                    onClickIcon={() => {
                        flag = true
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const rightIcon = container.querySelector('.right-icon');
        fireEvent.click(rightIcon!);
        expect(flag).toBe(true);
    })
    it('TextField allowClear', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    allowClear={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-text-field-allow-clear`);
        expect(!!dom).toBe(true);
        const inputDom = document.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: '123'}});
        const clearDom = container.querySelector('.clean-up-icon')!;
        fireEvent.click(clearDom);
        expect(inputDom.value).toBe('');
    })
    it('TextField addonBefore addonAfter', () => {
        let after: boolean = false;
        let before: boolean = false;
        const Test = () => {
            const onClickAddonAfter = () => {
                after = true;
            }
            const onClickAddonBefore = () => {
                before = true;
            }
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    addonBefore={'https://'}
                    addonAfter={'.com'}
                    onClickAddonAfter={onClickAddonAfter}
                    onClickAddonBefore={onClickAddonBefore}
                />
            )
        }
        const {container} = render(<Test />);
        const addonBeforeDom = container.querySelector(`.text-field-content-before`);
        const addonAfterDom = container.querySelector(`.text-field-content-after`);
        expect(!!addonBeforeDom).toBe(true);
        expect(!!addonAfterDom).toBe(true);
        fireEvent.click(addonAfterDom!);
        fireEvent.click(addonBeforeDom!);
        expect(after).toBe(true);
        expect(before).toBe(true);
    })
    it('TextField onChange', () => {
        let val: string = '';
        let isFocus: boolean = false;
        const Test = () => {
            const [value, setValue] = useState('');
            return (
                <TextField
                    labelMode={"inside"}
                    label="输入框"
                    placeholder="请输入用户名"
                    value={value}
                    onChange={(e) => {
                        val = e.target.value;
                        setValue(e.target.value);
                    }}
                    onFocus={() => {
                        isFocus = true;
                    }}
                />
            )
        }
        render(<Test />);
        const placeholderDom = document.querySelector('.text-field-label-placeholder')!;
        fireEvent.click(placeholderDom);
        expect(isFocus).toBe(true);
        const inputDom = document.querySelector('input')!;
        fireEvent.change(inputDom, {target: {value: '123'}});
        expect(val).toBe('123');
    })
    it('TextField search', () => {
        let val: string = '';
        const arr: any = [
            {
                value: '嘻嘻'
            },
            {
                value: '1123'
            },
            {
                value: '哈哈'
            },
            {
                value: '派拉软件'
            },
            {
                value: '456'
            },
            {
                value: '789'
            }
        ]
        const Test = () => {
            const [value, setValue] = useState('');
            const changeValue = (event: React.ChangeEvent<HTMLInputElement>) => {
                val = event.target.value;
                setValue(event.target.value)
            }

            const onSelect = (item: any) => {
                val = item.value;
                setValue(item.value);
            }

            const fetchSuggestions = (str: string, cb: Function) => {
                const data: any[] = ['123'];
                for (let i = 0, l = arr.length; i < l; i++) {
                    const item = arr[i];
                    if (item.value.indexOf(str) !== -1) data.push(item);
                }
                cb(data);
            }

            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    value={value}
                    fetchSuggestions={fetchSuggestions}
                    onSelect={onSelect}
                    onChange={changeValue}
                />
            )
        }
        render(<Test />);
        act(() => {
            const inputDom = document.querySelector('input')!;
            fireEvent.focus(inputDom);
            fireEvent.change(inputDom, {target: {value: ''}});
            setTimeout(() => {
                // 模拟键盘向下
                fireEvent.keyDown(inputDom, {keyCode: 40});
                // 模拟键盘向上
                fireEvent.keyDown(inputDom, {keyCode: 38});
                // 模拟键盘回车
                fireEvent.keyDown(inputDom, {keyCode: 13});
                expect(val).toBe('789');
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
    it('TextField limitLength', () => {
        let val: string = '';
        const Test = () => {
            const [value, setValue] = useState('11111111111111111');
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    value={value}
                    limitLength={10}
                    onChange={(e) => {
                        val = e.target.value;
                        setValue(e.target.value);
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const inputDom = container.querySelector('input')!;
            fireEvent.focus(inputDom);
            fireEvent.blur(inputDom);
            expect(val).toBe('1111111111');
        })
    })
    it('TextField multiline', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    multiline={true}
                />
            )
        }
        const {container} = render(<Test />);
        const textareaDom = container.querySelector('textarea')!;
        expect(textareaDom).toBeInTheDocument();
    })
});
