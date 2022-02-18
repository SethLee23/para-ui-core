import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Select from 'src/Select';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSelect} from './codeString';
import apiData from './api';
import './index.scss';

const list: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: 'casd234',
        value: 'casd234'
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

const ParaSelect: FunctionComponent = () => {
    return (
        <div className={'paraui-select-demo'}>
            <Title name={'下拉框'}>代码演示</Title>
            <CodeBox
                code={basicSelect}
                title={'基本'}
                description={'最简单的用法。'}
            >
                <Select
                    label={'下拉框'}
                    placeholder={'请选择'}
                    list={list}
                />
            </CodeBox>

            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelect;
