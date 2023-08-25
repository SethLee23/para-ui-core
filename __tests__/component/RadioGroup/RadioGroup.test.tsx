import React, {useState} from 'react';
import {render, fireEvent} from '@testing-library/react';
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
                />
            )
        }
        const {container} = render(<Test />);
        const label = container.querySelector(`.radio-group-label`);
        expect(label).toHaveTextContent('单选框组');
    })
});
