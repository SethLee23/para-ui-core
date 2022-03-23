import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Label from 'src/Label';
import WarningCircle from "@para-ui/icons/WarningCircle";
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicLabel} from './codeString';
import apiData from './api';
import './index.scss';

const ParaLabel: FunctionComponent = () => {

    return (
        <div className={'paraui-label-demo'}>
            <Title name={'标题'}>代码演示</Title>
            <CodeBox
                code={basicLabel}
                title={'基本'}
                description={'标题。'}
            >
                <Label
                    label={'标题'}
                />
                <br />
                <Label
                    label={'标题'}
                    required={true}
                />
                <br />
                <Label
                    label={'标题'}
                    tooltip={'帮组提示'}
                />
                <br />
                <Label
                    label={'标题'}
                    required={true}
                    tooltip={'帮组提示'}
                />
                <br />
                <Label
                    label={'标题'}
                    required={true}
                    tooltip={'帮组提示'}
                    tooltipIcon={<WarningCircle />}
                />
            </CodeBox>
            <CodeBox
                code={basicLabel}
                title={'基本'}
                description={'标题。'}
            >
                <Label
                    label={'标题'}
                    tooltipType={'line'}
                />
                <br />
                <Label
                    label={'标题'}
                    required={true}
                    tooltipType={'line'}
                />
                <br />
                <Label
                    label={'标题'}
                    tooltip={'帮组提示'}
                    tooltipType={'line'}
                />
                <br />
                <Label
                    label={'标题'}
                    required={true}
                    tooltip={'帮组提示'}
                    tooltipType={'line'}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaLabel;
