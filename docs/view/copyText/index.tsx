import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import CopyText from 'src/CopyText';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicCopyText} from './codeString';
import apiData from './api';
import './index.scss';

const ParaAutoBox: FunctionComponent = () => {
    return (
        <div className={'paraui-copy-text-demo'}>
            <Title name={'复制文本'}>代码演示</Title>
            <CodeBox
                components={{CopyText}}
                code={basicCopyText}
                title={'基本'}
                description={'基本。'}
            >
                <CopyText
                    label={'复制文本'}
                    type={"input"}
                    value={'46831634616454'}
                />
                <br />
                <CopyText
                    label={'复制文本：'}
                    value={'46831634616454'}
                />
                <br />
                <CopyText
                    value={'46831634616454'}
                />
                <br />
                <CopyText
                    copyValue={'123'}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAutoBox;
