import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import InputNumber from 'src/InputNumber';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicInputNumber, limitInputNumber, sizeInputNumber} from './codeString';
import apiData from './api';
import './index.scss';

const ParaInputNumber: FunctionComponent = () => {
    const [val, setVal] = useState<number>(15);
    const [val1, setVal1] = useState<number>();
    const [val2, setVal2] = useState<number>();

    const change = (val: any) => {
        console.log(val);
        setVal(val);
    }

    const change1 = (val: any) => {
        console.log(val, 'change1');
        setVal1(val);
    }

    const change2 = (val: any) => {
        console.log(val);
        setVal2(val);
    }


    return (
        <CodeBox
            code={limitInputNumber}
            title={'最大最小限制'}
            description={'最大最小限制。'}
        >
            <InputNumber
                label={'数字输入框(最大)'}
                value={val}
                max={10}
                min={1}
                onChange={change}
            />
            <InputNumber
                label={'数字输入框(最小)'}
                value={val1}
                //min={1}
                onChange={change1}
            />
            <InputNumber
                label={'数字输入框(最大最小)'}
                value={val2}
                min={1}
                max={10}
                onChange={change2}
            />
        </CodeBox>
    )

    return (
        <div className={'paraui-input-number-demo'}>
            <Title name={'数字输入框'}>代码演示</Title>
            <CodeBox
                code={basicInputNumber}
                title={'基本'}
                description={'基本。'}
            >
                <InputNumber
                    label={'数字输入框(上下加减)'}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(左右加减)'}
                    btnMode={"lr"}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(无按钮)'}
                    btnMode={"none"}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(必填)'}
                    required={true}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(禁用)'}
                    disabled={true}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(禁用加)'}
                    disabledAdd={true}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(禁用减)'}
                    disabledReduce={true}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(必填)'}
                    required={true}
                    onChange={change}
                    error={true}
                    helperText={'请输入'}
                />
            </CodeBox>
            <CodeBox
                code={sizeInputNumber}
                title={'尺寸'}
                description={'尺寸。'}
            >
                <InputNumber
                    label={'数字输入框(大)'}
                    size={"large"}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(中)'}
                    size={"medium"}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(小)'}
                    size={"small"}
                    onChange={change}
                />
            </CodeBox>
            <CodeBox
                code={limitInputNumber}
                title={'最大最小限制'}
                description={'最大最小限制。'}
            >
                <InputNumber
                    label={'数字输入框(最大)'}
                    value={val}
                    max={10}
                    onChange={change}
                />
                <InputNumber
                    label={'数字输入框(最小)'}
                    value={val1}
                    min={1}
                    onChange={change1}
                />
                <InputNumber
                    label={'数字输入框(最大最小)'}
                    value={val2}
                    min={1}
                    max={10}
                    onChange={change2}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaInputNumber;
