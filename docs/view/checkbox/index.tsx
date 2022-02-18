import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Checkbox from 'src/Checkbox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoTips} from './codeString';
import apiData from './api';
import './index.scss';

const ParaCheckbox: FunctionComponent = () => {
    return (
        <div className={'paraui-checkbox-demo'}>
            <Title name={'复选框'}>代码演示</Title>
            <CodeBox
                code={basicAutoTips}
                title={'基本'}
                description={'最简单的用法。'}
            >
                <Checkbox
                    label="默认"
                />
                <Checkbox
                    label="选中"
                    checked={true}
                />
                <Checkbox
                    label="半选"
                    indeterminate={true}
                />
                <br/>
                <Checkbox
                    label="默认"
                    disabled={true}
                />
                <Checkbox
                    label="选中"
                    checked={true}
                    disabled={true}
                />
                <Checkbox
                    label="半选"
                    indeterminate={true}
                    disabled={true}
                />
            </CodeBox>
            <CodeBox
                code={basicAutoTips}
                title={'复选框组'}
                description={'复选框组。'}
            >

            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaCheckbox;
