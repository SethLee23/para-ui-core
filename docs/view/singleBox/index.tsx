import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import SingleBox from 'src/SingleBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSingleBox, sizeSingleBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaSingleBox: FunctionComponent = () => {
    const [val, setVal] = useState<any>([])

    const change = (str: any) => {
        console.log(str)
        setVal(str)
    }

    return (
        <div className={'paraui-single-box-demo'}>
            <Title name={'单值框'}>代码演示</Title>
            <CodeBox
                code={basicSingleBox}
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
                    error={true}
                    helperText={'请输入'}
                />
            </CodeBox>
            <CodeBox
                code={sizeSingleBox}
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
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSingleBox;
