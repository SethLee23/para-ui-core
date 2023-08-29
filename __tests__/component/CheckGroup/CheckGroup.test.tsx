import React, {useState} from 'react';
import {render, fireEvent, screen} from '@testing-library/react';
import CheckboxGroup, {CheckboxListProps} from '../../../src/CheckboxGroup';
import {$prefixCls} from '../../../src/GlobalContext/constant';
import RadioGroup from "../../../src/RadioGroup";

const list: CheckboxListProps[] = [
    {
        label: '选项1',
        name: '1'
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

const list1: CheckboxListProps[][] = [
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

describe('CheckboxGroup Component', () => {
    it('CheckboxGroup correctly', () => {
        const Test = () => {
            return (
                <CheckboxGroup
                    label={'多选框组'}
                    list={list}
                    defaultValue={['1']}
                    className={'radio-demo'}
                />
            )
        }
        const {container} = render(<Test />);
        const label = container.querySelector(`.checkbox-group-label`);
        expect(label).toHaveTextContent('多选框组');
    })
    it('CheckboxGroup disabled', () => {
        const Test = () => {
            return (
                <CheckboxGroup
                    label={'多选框组'}
                    list={list}
                    disabled={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-checkbox-group-disabled`);
        expect(!!dom).toBe(true);
    })
    it('CheckboxGroup help', () => {
        const Test = () => {
            return (
                <CheckboxGroup
                    label={'多选框组'}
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
    it('CheckboxGroup error', () => {
        const Test = () => {
            return (
                <CheckboxGroup
                    label={'多选框组'}
                    list={list}
                    error={true}
                    helperText={'请选择'}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-checkbox-group-error`);
        expect(!!dom).toBe(true);
        const helpDom = screen.getByText('请选择');
        expect(!!helpDom).toBe(true);
        const radio = container.querySelector(`.checkbox-group-content > span:nth-child(2) > label`)!;
        fireEvent.click(radio);
    })
    it('CheckboxGroup required', () => {
        const Test = () => {
            return (
                <CheckboxGroup
                    list={list}
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.label-required`);
        expect(!!dom).toBe(true);
    })
    it('CheckboxGroup row', () => {
        const Test = () => {
            return (
                <CheckboxGroup
                    label={'多选框组'}
                    list={list}
                    row={false}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-checkbox-group-column`);
        expect(!!dom).toBe(true);
    })
    it('CheckboxGroup onChange', () => {
        let valCom: string[] = [];
        const Test = () => {
            const [value, setValue] = useState<string[]>(['1']);

            const onChange = (val: string[]) => {
                valCom = val;
                setValue(val);
            }
            return (
                <CheckboxGroup
                    label={'多选框组'}
                    list={list}
                    value={value}
                    itemWidth={'100px'}
                    onChange={onChange}
                />
            )
        }
        const {container} = render(<Test />);
        const radioFirst = container.querySelector(`.checkbox-group-content > span:first-child > label`)!;
        fireEvent.click(radioFirst);
        fireEvent.click(radioFirst);
        const radio = container.querySelector(`.checkbox-group-content > span:nth-child(2) > label`)!;
        fireEvent.click(radio);
        expect(JSON.stringify(valCom)).toBe(JSON.stringify(['1', '2']));
    })
    it('CheckboxGroup MultiLine', () => {
        const Test = () => {
            return (
                <CheckboxGroup
                    label={'多选框组（多行）'}
                    list={list1}
                    itemWidth={'100px'}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.checkbox-group-content-item`);
        expect(!!dom).toBe(true);
    })
});
