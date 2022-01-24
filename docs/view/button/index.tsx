import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import {btnType} from './codeString';
import apiData from './api';
import './index.scss';

const ParaButton: FunctionComponent = () => {

    return (
        <div className={'paraui-button-demo'}>
            <h1>按钮</h1>
            <CodeBox code={btnType} title={'按钮'} description={'普通按钮'}>
                <Button variant="contained">
                    新增名单
                </Button>
            </CodeBox>
            <APITable
                data={apiData}
            />
        </div>
    );
};

export default ParaButton;
