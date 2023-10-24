import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import DragVerify from 'src/DragVerify';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicDragVerify} from './codeString';
import apiData from './api';
import {Get} from '@paraview/lib';
import './index.scss';

let count = 0;

const ParaDragVerify: FunctionComponent = () => {

    // 获取图片信息
    const getImgInfo = async () => {
        const result = await Get({
            url: '/slider',
            ctx: 'demo'
        })
        return result.data.data;
    }

    // 校验滑块位置是否正确，实际应该是请求接口判断
    const verify = () => {
        count++;
        if (count === 3) return true;
        return false;
    }

    return (
        <div className={'paraui-drag-verify-demo'}>
            <Title name={'滑块校验'}>代码演示</Title>
            <CodeBox
                components={{DragVerify,Get}}
                code={basicDragVerify}
                title={'基本'}
                description={'基本。'}
            >
                <div style={{width: '300px'}}>
                    <DragVerify getImgInfo={getImgInfo} verify={verify} />
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaDragVerify;
