import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Select from '../../../src/Select';
import CloseIcon from "@para-ui/icons/Close";
import {$prefixCls} from '../../../src/GlobalContext/constant';

const list: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: '选项2',
        value: 2
    },
    {
        label: <div>casd234gg___gg</div>,
        value: 'casd234gg___gg'
    },
    {
        label: 'casd434',
        value: 'casd434'
    },
    {
        label: '选项三3',
        value: '选项三3',
        children: [
            {
                label: '选项三3-1',
                value: '选项三3-1',
            },
            {
                label: '选项三3-2',
                value: '选项三3-2',
            },
            {
                label: '选项三3-3',
                value: '选项三3-3',
            }
        ]
    },
    {
        label: '选项三4',
        value: '选项三4',
        children: [
            {
                label: '选项三4-1',
                value: '选项三4-1',
            },
            {
                label: '选项三4-2',
                value: '选项三4-2',
            },
            {
                label: '选项三4-3',
                value: '选项三4-3',
            }
        ]
    }
];

const list1: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: '选项2',
        value: 2
    },
    {
        label: <div>casd234gg___gg</div>,
        value: 'casd234gg___gg'
    },
    {
        label: 'casd434',
        value: 'casd434'
    },
    {
        label: '选项三3',
        value: '选项三3',
        children: [
            {
                label: '选项三3-1',
                value: '选项三3-1',
            },
            {
                label: '选项三3-2',
                value: '选项三3-2',
            },
            {
                label: '选项三3-3',
                value: '选项三3-3',
            }
        ]
    },
    {
        label: '选项三4',
        value: '选项三4',
        children: [
            {
                label: '选项三4-1',
                value: '选项三4-1',
            },
            {
                label: '选项三4-2',
                value: '选项三4-2',
            },
            {
                label: '选项三4-3',
                value: '选项三4-3',
            }
        ]
    },
    "demo"
];

const list2: any[] = [
    {
        label: <div style={{color: 'rgba(46,101,230,1)'}}>选项1</div>,
        value: 'rgba(46,101,230,1)',
        bg: 'rgba(46,101,230,0.2)'
    },
    {
        label: <div style={{color: 'rgba(134,50,245,1)'}}>选项2</div>,
        value: 'rgba(134,50,245,1)',
        bg: 'rgba(134,50,245,0.2)'
    },
    {
        label: <div style={{color: 'rgba(244,66,66,1)'}}>选项3</div>,
        value: 'rgba(244,66,66,1)',
        bg: 'rgba(244,66,66,0.2)',
    },
    {
        label: <div style={{color: 'rgba(255,147,38,1)'}}>选项4</div>,
        value: 'rgba(255,147,38,1)',
        bg: 'rgba(255,147,38,0.2)'
    }
];

describe('Select Component', () => {
    it('Select correctly', () => {
        const Test = () => {
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    defaultValue={2}
                />
            )
        }
        render(<Test />);
        const labelDom = screen.getByText('下拉框');
        expect(!!labelDom).toBe(true);
        const valDom = screen.getByText('选项2');
        expect(!!valDom).toBe(true);
    })
    it('Select required', () => {
        const Test = () => {
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list1}
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
        const placeholderDom = screen.getByText('请选择');
        expect(!!placeholderDom).toBe(true);
    })
    it('Select disabled', () => {
        const Test = () => {
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    labelMode={"inside"}
                    disabled={true}
                    disabledTip={'禁用'}
                    multiple={true}
                    defaultValue={[1, 2]}
                />
            )
        }
        render(<Test />);
        const disabledDom = document.querySelector(`.${$prefixCls}-select-disabled`);
        expect(disabledDom).toBeInTheDocument();
    })
    it('Select error', () => {
        const Test = () => {
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    error={true}
                    helperText={'请输入'}
                />
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.${$prefixCls}-select-error`);
        expect(errorDom).toBeInTheDocument();
    })
    it('Select help', () => {
        const Test = () => {
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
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
    it('Select allowClear', () => {
        let val = 2;
        const Test = () => {
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    allowClear={true}
                    defaultValue={2}
                    onChange={(value) => {
                        val = value;
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-select-allow-clear`);
        expect(!!dom).toBe(true);
        const clearDom = container.querySelector('.clean-up-icon')!;
        fireEvent.click(clearDom);
        expect(val).toBe('');
    });
    it('Select search', () => {
        let val = '';
        const Test = () => {
            const [valueRadio, setValueRadio] = useState<any>('');
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    value={valueRadio}
                    allowClear={true}
                    search={true}
                    className={'search-demo'}
                    onChange={(value) => {
                        val = value;
                        setValueRadio(value);
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            setTimeout(() => {
                const inputDom = document.querySelector(`.select-popover-search input`)!;
                fireEvent.change(inputDom, {target: {value: '1'}});
                setTimeout(() => {
                    fireEvent.keyDown(inputDom, {keyCode: 13});
                    // 模拟键盘向下
                    fireEvent.keyDown(document, {keyCode: 40});
                    // 模拟键盘向上
                    fireEvent.keyDown(document, {keyCode: 38});
                    // 模拟键盘回车
                    fireEvent.keyDown(document, {keyCode: 13});
                    expect(val).toBe('选项三4-1');
                }, 300)
                jest.advanceTimersByTime(300)
            }, 300)
            jest.advanceTimersByTime(300)
        })
    });
    it('Select search fetchSuggestions', () => {
        let val = '';
        const Test = () => {
            const [valueRadio, setValueRadio] = useState<any>('');
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    value={valueRadio}
                    allowClear={true}
                    search={true}
                    className={'search-demo'}
                    fetchSuggestions={(value, cb) => {
                        cb(list)
                    }}
                    onChange={(value) => {
                        val = value;
                        setValueRadio(value);
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            setTimeout(() => {
                const inputDom = document.querySelector(`.select-popover-search input`)!;
                fireEvent.change(inputDom, {target: {value: '1'}});
                setTimeout(() => {
                    fireEvent.keyDown(inputDom, {keyCode: 13});
                    // 模拟键盘向下
                    fireEvent.keyDown(document, {keyCode: 40});
                    // 模拟键盘向上
                    fireEvent.keyDown(document, {keyCode: 38});
                    // 模拟键盘回车
                    fireEvent.keyDown(document, {keyCode: 13});
                    expect(val).toBe('选项三4-1');
                }, 300)
                jest.advanceTimersByTime(300)
            }, 300)
            jest.advanceTimersByTime(300)
        })
    });
    it('Select radio onchange', () => {
        let val = '';
        const Test = () => {
            const [valueRadio, setValueRadio] = useState<any>('');
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    allowClear={true}
                    value={valueRadio}
                    disabled={['casd434', '选项三3-1']}
                    onChange={(value) => {
                        val = value;
                        setValueRadio(value);
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            setTimeout(() => {
                // 模拟键盘向下
                fireEvent.keyDown(document, {keyCode: 40});
                // 模拟键盘向上
                fireEvent.keyDown(document, {keyCode: 38});
                // 模拟键盘回车
                fireEvent.keyDown(document, {keyCode: 13});
                expect(val).toBe('选项三4-1');
                setTimeout(() => {
                    const popoverList = document.querySelector(`.select-popover-list`)!;
                    const itemFirst = popoverList.querySelector(`.select-popover-list-item:first-child`)!;
                    fireEvent.mouseEnter(itemFirst);
                    fireEvent.mouseLeave(itemFirst);
                }, 300)
                jest.advanceTimersByTime(300);
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
    it('Select check onchange', () => {
        let val: string[] = [];
        const Test = () => {
            const [valueCheck, setValueCheck] = useState<string[]>([]);
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    allowClear={true}
                    value={valueCheck}
                    multiple={true}
                    onChange={(value) => {
                        val = value;
                        setValueCheck(value);
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            setTimeout(() => {
                // 模拟键盘向下
                fireEvent.keyDown(document, {keyCode: 40});
                // 模拟键盘向上
                fireEvent.keyDown(document, {keyCode: 38});
                // 模拟键盘回车
                fireEvent.keyDown(document, {keyCode: 13});
                expect(JSON.stringify(val)).toBe('["选项三4-1"]');
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
    it('Select check more', () => {
        let val: string[] = [];
        const Test = () => {
            const [valueCheck, setValueCheck] = useState<string[]>(['casd434']);
            return (
                <Select
                    label="下拉框"
                    placeholder="请选择"
                    list={list}
                    allowClear={true}
                    value={valueCheck}
                    multiple={true}
                    disabled={['casd434']}
                    onChange={(value) => {
                        val = value;
                        setValueCheck(value);
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            setTimeout(() => {
                const checkDom = document.querySelector(`.check-select-content`)!;
                Object.defineProperty(checkDom, 'scrollHeight', {value: 60});
                Object.defineProperty(checkDom, 'clientHeight', {value: 30});
                fireEvent.keyDown(document, {keyCode: 40});
                fireEvent.keyDown(document, {keyCode: 13});
                fireEvent.keyDown(document, {keyCode: 40});
                fireEvent.keyDown(document, {keyCode: 40});
                fireEvent.keyDown(document, {keyCode: 13});
                window.dispatchEvent(new Event('resize'));
                setTimeout(() => {
                    const checkMore = container.querySelector('.check-select-content-item-more')!;
                    expect(!!checkMore).toBe(true);
                    fireEvent.click(checkMore);
                    setTimeout(() => {
                        const moreFirst = document.querySelector('.select-more-content > .select-more-content-item:nth-child(2)')!;
                        const svg = moreFirst.querySelector('svg')!;
                        fireEvent.click(svg);
                        expect(JSON.stringify(val)).toBe("[\"casd434\",\"选项三4-1\"]");
                        const dom = document.querySelector(`.${$prefixCls}-select-allow-clear`);
                        expect(!!dom).toBe(true);
                        const clearDom = container.querySelector('.clean-up-icon')!;
                        fireEvent.click(clearDom);
                        expect(JSON.stringify(val)).toBe("[\"casd434\"]");
                    }, 300)
                    jest.advanceTimersByTime(300);
                }, 300)
                jest.advanceTimersByTime(300)
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
    it('Select custom content radio', () => {
        const Test = () => {
            return (
                <Select
                    label={'下拉框（自定义下拉）'}
                    placeholder={'请选择'}
                    list={list2}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            setTimeout(() => {
                // 模拟键盘向下
                fireEvent.keyDown(document, {keyCode: 40});
                // 模拟键盘向上
                fireEvent.keyDown(document, {keyCode: 38});
                // 模拟键盘回车
                fireEvent.keyDown(document, {keyCode: 13});
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
    it('Select custom content check', () => {
        const Test = () => {
            return (
                <Select
                    label={'下拉框（自定义下拉）'}
                    placeholder={'请选择'}
                    list={list2}
                    multiple={true}
                    overLine={true}
                    className={'custom-select-multiple'}
                    renderContent={(item: any, type: boolean | 'more') => {
                        if (type === false) {
                            return (
                                <span style={{
                                    background: item.bg,
                                    padding: '0 10px',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}>
                                        <span>{item.label}</span>
                                        <CloseIcon style={{color: item.value, marginLeft: '4px'}} />
                                    </span>
                            )
                        }
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        act(() => {
            const selectContent = container.querySelector(`.select-content`)!;
            fireEvent.click(selectContent);
            setTimeout(() => {
                // 模拟键盘向下
                fireEvent.keyDown(document, {keyCode: 40});
                // 模拟键盘向上
                fireEvent.keyDown(document, {keyCode: 38});
                // 模拟键盘回车
                fireEvent.keyDown(document, {keyCode: 13});
            }, 300)
            jest.advanceTimersByTime(300);
        })
    })
});
