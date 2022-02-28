import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import MultiBox from 'src/MultiBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicMultiBox, sizeMultiBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaMultiBox: FunctionComponent = () => {
    const [val, setVal] = useState<any>([])

    const change = (str: any) => {
        console.log(str)
        setVal(str)
    }

    return (
        <div className={'paraui-multi-box-demo'}>
            <Title name={'多值框'}>代码演示</Title>
            <CodeBox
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
                    error={true}
                    helperText={'请输入'}
                />
            </CodeBox>
            <CodeBox
                code={sizeMultiBox}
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
            <APITable data={apiData} />
        </div>
    );
};

export default ParaMultiBox;
