import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import SingleBox from 'src/SingleBox';
import {$prefixCls} from 'src/GlobalContext/constant';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSingleBox, sizeSingleBox, selectSingleBox} from './codeString';
import apiData from './api';
import './index.scss';

const arr: any = ['嘻嘻', '2', '哈哈', '派拉软件', '123', '1123123'];

const ParaSingleBox: FunctionComponent = () => {
    const [val, setVal] = useState<any>([])
    const [val1, setVal1] = useState<any>([])

    const change = (str: any) => {
        console.log(str)
        setVal(str)
    }

    const change1 = (str: any) => {
        console.log(str)
        setVal1(str)
    }

    const fetchSuggestions = (val: string, cb: any) => {
        console.log(val, 'fetchSuggestions')
        const data: any[] = [];
        for (let i = 0, l = arr.length; i < l; i++) {
            const item = arr[i];
            if (item.indexOf(val) !== -1) data.push(item);
        }
        cb(data);
    }

    return (
        <div className={`paraui-single-box-demo ${$prefixCls}-form`}>
            <Title name={'单值框'}>代码演示</Title>
            <CodeBox
                code={basicSingleBox}
                components={{SingleBox,useState}}
                title={'基本'}
                description={'基本。'}
            >
                <SingleBox
                    label={'单值框'}
                    value={val}
                    onChange={change}
                />
                <SingleBox
                    label={'单值框'}
                    disabled={true}
                />
                <SingleBox
                    label={'单值框'}
                    disabled={true}
                    value={['para']}
                />
                <SingleBox
                    label={'单值框'}
                    required={true}
                />
                <SingleBox
                    label={'单值框'}
                    helperText={'请输入'}
                />
                <SingleBox
                    label={'单值框(指定错误)'}
                    helperText={['请输入']}
                    defaultValue={['']}
                />
                <SingleBox
                    label={'单值框'}
                    labelTooltip={{tooltip: '帮助提示'}}
                />
                <SingleBox
                    label={'单值框'}
                    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
                />
            </CodeBox>
            <CodeBox
                code={sizeSingleBox}
                components={{SingleBox,useState}}
                title={'大小'}
                description={'36px, 32px, 28px。'}
            >
                <SingleBox
                    label={'单值框'}
                    size={"large"}
                />
                <SingleBox
                    label={'单值框'}
                    size={"medium"}
                />
                <SingleBox
                    label={'单值框'}
                    size={"small"}
                />
            </CodeBox>
            <CodeBox
                code={selectSingleBox}
                title={'输入框模糊匹配'}
                components={{SingleBox,useState}}
                description={'输入框带下拉搜索。'}
            >
                <SingleBox
                    label={'单值框'}
                    value={val1}
                    onChange={change1}
                    fetchSuggestions={fetchSuggestions}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSingleBox;
