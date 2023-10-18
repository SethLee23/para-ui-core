import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Label from 'src/Label';
import WarningCircle from "@para-ui/icons/WarningCircle";
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {iconLabel, lineLabel} from './codeString';
import apiData from './api';
import './index.scss';

const ParaLabel: FunctionComponent = () => {

    return (
        <div className={'paraui-label-demo'}>
            <Title name={'标题'}>代码演示</Title>
            <CodeBox
                code={iconLabel}
                components={{WarningCircle,Label}}
                title={'提示带图标的标题'}
                description={'提示带图标的标题。'}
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
                code={lineLabel}
                components={{WarningCircle,Label}}
                title={'提示下划线的标题'}
                description={'提示下划线的标题。'}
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
