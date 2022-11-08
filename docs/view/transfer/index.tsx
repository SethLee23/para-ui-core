import React, {FunctionComponent, useEffect, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Transfer,{IItemDataProps} from 'src/Transfer';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicTransfer, valueTransfer} from './codeString';
import apiData from './api';
import './index.scss';

const mockData: IItemDataProps[] = [];
const mockData2: IItemDataProps[] = [];
for (let i = 0; i < 4; i++) {
    mockData.push({
        key: i.toString(),
        name: `content${i + 1}`,
        //description: `description of content${i + 1}`,
        checked: false,
        tagColor: `rgb(${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)})`,
        disabled: i === 1
    });
}
for (let i = 0; i < 5; i++) {
    mockData2.push({
        key: i.toString(),
        name: `content${i + 1}`,
        //description: `description of content${i + 1}`,
        checked: i % 2 === 0
    });
}

const ParaTransfer: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);

    return (
        <div className={'paraui-transfer-demo'}>
            <Title name={'穿梭框'}>代码演示</Title>
            <CodeBox
                code={basicTransfer}
                title={'基本'}
                description={'基本。'}
            >
                <Transfer
                    data={mockData}
                    value={val}
                    render={(item)=>{
                      item.name = item.name+'render'
                    }}
                    onChange={(val) => {
                        console.log(val)
                    }}/>
            </CodeBox>
            <CodeBox
                code={valueTransfer}
                title={'默认选中值'}
                description={'默认选中值。'}
            >
                <Transfer data={mockData2} onChange={(val) => {
                    //val 就是选中的值
                    console.log(val)
                }}/>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTransfer;
