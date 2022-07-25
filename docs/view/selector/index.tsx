import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Selector from 'src/Selector';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSelector} from './codeString';
import apiData from './api';
import './index.scss';

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133'
    }
];

const data1: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133'
    }
];

const data2: any = [];

const handData = () => {
    const json: any = {};
    for (let i = 0, l = data1.length; i < l; i++) {
        const item: any = data1[i];
        json[item.key] = item;
    }
    for (let i = 0, l = data1.length; i < l; i++) {
        const item: any = data1[i];
        if (item.parentId) {
            if (!json[item.parentId].children) json[item.parentId].children = [];
            json[item.parentId].children.push(item)
        } else {
            data2.push(item);
        }
    }
}

handData();

const ParaSelector: FunctionComponent = () => {

    const handNodeInfo = (item: any) => {
        return item;
    }

    return (
        <div className={'paraui-selector-demo paraui-form'}>
            <Title name={'选择器'}>代码演示</Title>
            <CodeBox
                code={basicSelector}
                title={'基本'}
                description={'基本。'}
            >
                <Selector layout={"lr"} data={data} handNodeInfo={handNodeInfo} />
                <br />
                <br />
                <br />
                <Selector layout={"tb"} data={data2} />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelector;
