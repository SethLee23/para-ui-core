import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import Radio from '../../../src/Radio';
import {RadioListProps} from "../../../src";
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

describe('Radio Component', () => {
    it('Radio correctly', () => {
        const Test = () => {
            return (
                <Radio label={'默认'} className={'demo'} defaultChecked={true} />
            )
        }
        const {container} = render(<Test />);
        const label = container.querySelector(`.radio-label`);
        expect(label).toHaveTextContent('默认');
    });
    it('Radio checked', () => {
        const Test = () => {
            return (
                <Radio label={'默认'} checked={true} />
            )
        }
        render(<Test />);
        const check = document.querySelector(`.${$prefixCls}-radio-checked`);
        expect(!!check).toBe(true);
    });
    it('Radio disabled', () => {
        const Test = () => {
            return (
                <Radio label={'默认'} disabled={true} />
            )
        }
        const {container} = render(<Test />);
        const disabled = document.querySelector(`.${$prefixCls}-radio-disabled`);
        expect(!!disabled).toBe(true);
    })
    it('Radio disabled checked', () => {
        const Test = () => {
            return (
                <Radio label={'默认'} disabled={true} checked={true} />
            )
        }
        const {container} = render(<Test />);
        const disabled = document.querySelector(`.${$prefixCls}-radio-disabled`);
        expect(!!disabled).toBe(true);
        const check = document.querySelector(`.${$prefixCls}-radio-checked`);
        expect(!!check).toBe(true);
    })
    it('Radio help', () => {
        const Test = () => {
            return (
                <Radio label={'默认'}
                    labelTooltip={{tooltip: '帮助提示', className: 'help', helpClassName: 'help-popover'}} />
            )
        }
        render(<Test />);
        const help = document.querySelector(`.${$prefixCls}-help`);
        expect(!!help).toBe(true);
    });
    it('Radio onChange', () => {
        let val: boolean = false;
        const Test = () => {
            const [checkedCom, setCheckedCom] = useState<boolean>(false); // 复选框状态
            return (
                <Radio
                    label={'默认'}
                    checked={checkedCom}
                    onChange={(e, checked: boolean) => {
                        val = checked;
                        setCheckedCom(checked);
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const radio = container.querySelector(`.${$prefixCls}-radio`);
        fireEvent.click(radio!);
        expect(val).toBe(true);
    })
});
