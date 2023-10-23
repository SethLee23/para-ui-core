import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import MultiBox from 'src/MultiBox';
import {$prefixCls} from 'src/GlobalContext/constant';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicMultiBox, sizeMultiBox, selectMultiBox} from './codeString';
import apiData from './api';
import './index.scss';

const arr: any = ['嘻嘻', '2', '哈哈', '派拉软件', '123', '1123123'];

const ParaMultiBox: FunctionComponent = () => {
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

    const fetchSuggestionsKey = (val: string, cb: any) => {
        console.log(val, 'fetchSuggestionsKey')
        const data: any[] = [];
        for (let i = 0, l = arr.length; i < l; i++) {
            const item = arr[i];
            if (item.indexOf(val) !== -1) data.push(item);
        }
        cb(data);
    }


    const fetchSuggestionsValue = (val: string, cb: any) => {
        console.log(val, 'fetchSuggestionsValue')
        const data: any[] = [];
        for (let i = 0, l = arr.length; i < l; i++) {
            const item = arr[i];
            if (item.indexOf(val) !== -1) data.push(item);
        }
        cb(data);
    }

    return (
        <div className={`paraui-multi-box-demo ${$prefixCls}-form`}>
            <Title name={'多值框'}>代码演示</Title>
            <CodeBox
                components={{MultiBox,useState}}
                code={basicMultiBox}
                title={'基本'}
                description={'基本。'}
            >
                <MultiBox
                    label={'多值框'}
                    value={val}
                    onChange={change}
                />
                <MultiBox
                    label={'多值框'}
                    disabled={true}
                />
                <MultiBox
                    label={'多值框'}
                    disabled={true}
                    value={[{label: '姓名', value: 'lin'}]}
                />
                <MultiBox
                    label={'多值框'}
                    required={true}
                />
                <MultiBox
                    label={'多值框'}
                    helperText={'请输入'}
                />
                <MultiBox
                    label={'多值框(指定错误)'}
                    helperText={[{label: '请输入', value: '请输入'}, {label: '请输入'}]}
                    defaultValue={[{label: '123', value: '123'}]}
                />
                <MultiBox
                    label={'多值框'}
                    labelTooltip={{tooltip: '帮助提示'}}
                />
                <MultiBox
                    label={'多值框'}
                    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
                />
            </CodeBox>
            <CodeBox
                code={sizeMultiBox}
                components={{MultiBox,useState}}
                title={'大小'}
                description={'36px, 32px, 28px。'}
            >
                <MultiBox
                    label={'多值框'}
                    size={"large"}
                />
                <MultiBox
                    label={'多值框'}
                    size={"medium"}
                />
                <MultiBox
                    label={'多值框'}
                    size={"small"}
                />
            </CodeBox>
            <CodeBox
                code={selectMultiBox}
                components={{MultiBox,useState}}
                title={'输入框模糊匹配'}
                description={'输入框带下拉搜索。'}
            >
                <MultiBox
                    label={'多值框'}
                    value={val1}
                    onChange={change1}
                    fetchSuggestionsKey={fetchSuggestionsKey}
                    fetchSuggestionsValue={fetchSuggestionsValue}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaMultiBox;
