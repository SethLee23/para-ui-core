import React, {useState} from 'react';
import {render, fireEvent, screen} from '@testing-library/react';
import RadioGroup, {RadioListProps} from '../../../src/RadioGroup';
import {$prefixCls} from '../../../src/GlobalContext/constant';

const list: RadioListProps[] = [
    {
        label: '选项1',
        name: '1',
    },
    {
        label: '选项2',
        name: '2'
    },
    {
        label: '选项3',
        name: '3'
    }
];

const list1: RadioListProps[][] = [
    [
        {
            label: '选项1',
            name: '1',
        },
        {
            label: '选项2',
            name: '2'
        },
        {
            label: '选项3',
            name: '3'
        }
    ],
    [
        {
            label: '选项11',
            name: '11',
        },
        {
            label: '选项21',
            name: '21'
        },
        {
            label: '选项31',
            name: '31'
        }
    ]
];

describe('RadioGroup Component', () => {
    it('RadioGroup correctly', () => {
        const Test = () => {
            return (
                <RadioGroup
                    label={'单选框组'}
                    list={list}
                    defaultValue={'1'}
                    className={'radio-demo'}
                />
            )
        }
        const {container} = render(<Test />);
        const label = container.querySelector(`.radio-group-label`);
        expect(label).toHaveTextContent('单选框组');
    })
    it('RadioGroup disabled', () => {
        const Test = () => {
            return (
                <RadioGroup
                    label={'单选框组'}
                    list={list}
                    disabled={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-radio-group-disabled`);
        expect(!!dom).toBe(true);
    })
    it('RadioGroup help', () => {
        const Test = () => {
            return (
                <RadioGroup
                    label={'单选框组'}
                    list={list}
                    labelTooltip={{
                        tooltip: '帮组提示',
                        className: 'help',
                        tooltipType: 'line'
                    }}
                />
            )
        }
        render(<Test />);
        const help = document.querySelector(`.${$prefixCls}-help`);
        expect(!!help).toBe(true);
    })
    it('RadioGroup error', () => {
        const Test = () => {
            return (
                <RadioGroup
                    label={'单选框组'}
                    list={list}
                    error={true}
                    helperText={'请选择'}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-radio-group-error`);
        expect(!!dom).toBe(true);
        const helpDom = screen.getByText('请选择');
        expect(!!helpDom).toBe(true);
        const radio = container.querySelector(`.radio-group-content > span:nth-child(2) > label`)!;
        fireEvent.click(radio);
    })
    it('RadioGroup required', () => {
        const Test = () => {
            return (
                <RadioGroup
                    list={list}
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.label-required`);
        expect(!!dom).toBe(true);
    })
    it('RadioGroup row', () => {
        const Test = () => {
            return (
                <RadioGroup
                    label={'单选框组'}
                    list={list}
                    row={false}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-radio-group-column`);
        expect(!!dom).toBe(true);
    })
    it('RadioGroup onChange', () => {
        let valCom: string = '1';
        const Test = () => {
            const [value, setValue] = useState<any>('1');

            const onChange = (val: string) => {
                valCom = val;
                setValue(val);
            }
            return (
                <RadioGroup
                    label={'单选框组'}
                    list={list}
                    value={value}
                    itemWidth={'100px'}
                    onChange={onChange}
                />
            )
        }
        const {container} = render(<Test />);
        const radioFirst = container.querySelector(`.radio-group-content > span:first-child > label`)!;
        fireEvent.click(radioFirst);
        const radio = container.querySelector(`.radio-group-content > span:nth-child(2) > label`)!;
        fireEvent.click(radio);
        expect(valCom).toBe('2');
    })
    it('RadioGroup MultiLine', () => {
        const Test = () => {
            return (
                <RadioGroup
                    label={'单选框组（多行）'}
                    list={list1}
                    itemWidth={'100px'}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.radio-group-content-item`);
        expect(!!dom).toBe(true);
    })
});
