import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Transfer, {IItemDataProps} from 'src/Transfer';
import Popover from 'src/Popover';
import Help from "@para-ui/icons/Help";
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicTransfer, colorTransfer, helpTransfer, singleTransfer} from './codeString';
import apiData from './api';
import './index.scss';

const mockData: IItemDataProps[] = [];
const mockData2: IItemDataProps[] = [];
const mockData3: IItemDataProps[] = [];
for (let i = 0; i < 4; i++) {
    mockData.push({
        key: i.toString(),
        name: `content${i + 1}`,
        disabled: i === 1
    });
}
for (let i = 0; i < 5; i++) {
    mockData2.push({
        key: i.toString(),
        name: `content${i + 1}`,
        tagColor: `rgb(${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)})`,
    });
}

for (let i = 0; i < 5; i++) {
    mockData3.push({
        key: i.toString(),
        name: `content${i + 1}`,
        tagColor: `rgb(${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)},${Math.floor(Math.random() * 256)})`,
    });
}

const ParaTransfer: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);

    return (
        <div className={'paraui-transfer-demo'}>
            <Title name={'穿梭框'}>代码演示</Title>
            <CodeBox
                components={{Transfer,useState,Help,Popover,Math}}
                code={basicTransfer}
                title={'基本'}
                description={<div>
                    <p>1. 可以通过 customKey 自定义key值</p>
                    <p>2. 可以通过 disabled 来控制是否禁用</p>
                </div>}
            >
                <Transfer
                    data={mockData}
                    value={val}
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                components={{Transfer,useState,Help,Popover,Math}}
                code={singleTransfer}
                title={'基本'}
                description={<div>
                    <p>单选功能</p>
                </div>}
            >
                <Transfer
                    data={mockData}
                    value={val}
                    multiple={false}
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                code={colorTransfer}
                components={{Transfer,useState,Help,Popover,Math}}
                title={'带颜色条'}
                description={
                    <div>
                        <p>1. tagColor 控制是否带有颜色条</p>
                    </div>
                }
            >
                <Transfer
                    data={mockData2}
                    value={val}
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                code={helpTransfer}
                components={{Transfer,useState,Help,Popover,Math}}
                title={'带右侧内容'}
                description={
                    <div>
                        <p>1. rightIcon 控制右侧内容</p>
                    </div>
                }
            >
                <Transfer
                    data={mockData3}
                    value={val}
                    rightIcon={(item: IItemDataProps) => {
                        return (
                            <Popover
                                content={(
                                    <div style={{width: '60px', height: '60px'}}></div>
                                )}
                                placement={'bottomLeft'}
                                trigger={"hover"}
                                getPopupContainer={() => document.body}
                            >
                                <span className="help-box" onClick={(e: any) => {
                                    e.stopPropagation()
                                }}>
                                    <Help />
                                </span>
                            </Popover>
                        )
                    }}
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaTransfer;
