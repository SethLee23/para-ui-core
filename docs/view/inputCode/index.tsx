import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicInputCode,
    basic4InputCode,
    underlineInputCode,
    underline4InputCode,
    basicInputInputCode,
    basicInputSplitInputCode,
    basicErrorInputCode
} from './codeString';
import apiData,{apiDataInput} from './api';
import {Delay} from '@paraview/lib';
import './index.scss';

const ParaInputCode: FunctionComponent = () => {

    return (
        <div className={'paraui-input-code-demo paraui-v4-form'}>
            <Title name={'验证码'}>代码演示</Title>
            <CodeBox
                code={basicInputCode}
                components={{useState, Delay}}
                title={'卡片'}
                description={<>
                    <p>1. refreshCountdown为undefined不显示提示语</p>
                    <p>2. cardNumber卡片数量</p>
                    <p>3. separator自定义间隔</p>
                </>}
            >
            </CodeBox>
            <CodeBox
                code={basic4InputCode}
                components={{useState, Delay}}
                title={'卡片4位'}
                description={<>
                    <p>1. refreshCountdown为undefined不显示提示语</p>
                    <p>2. cardNumber卡片数量</p>
                    <p>3. separator自定义间隔</p>
                </>}
            >
            </CodeBox>
            <CodeBox
                code={underlineInputCode}
                components={{useState, Delay}}
                title={'下划线'}
                description={<>
                    <p>1. refreshCountdown为undefined不显示提示语</p>
                    <p>2. cardNumber卡片数量</p>
                    <p>3. separator自定义间隔</p>
                </>}
            >
            </CodeBox>
            <CodeBox
                code={underline4InputCode}
                components={{useState, Delay}}
                title={'下划线4位'}
                description={<>
                    <p>1. refreshCountdown为undefined不显示提示语</p>
                    <p>2. cardNumber卡片数量</p>
                    <p>3. separator自定义间隔</p>
                </>}
            >
            </CodeBox>
            <CodeBox
                code={basicInputInputCode}
                components={{useState, Delay}}
                title={'验证码框'}
                description={<>
                    验证码框
                </>}
            >
            </CodeBox>
            <CodeBox
                code={basicInputSplitInputCode}
                components={{useState, Delay}}
                title={'验证码框分离'}
                description={<>
                    验证码框分离
                </>}
            >
            </CodeBox>
            <CodeBox
                code={basicErrorInputCode}
                components={{useState, Delay}}
                title={'错误'}
                description={<>

                </>}
            >
            </CodeBox>
            <APITable data={apiData} subTitle={'InputCodeCardProps'} />
            <APITable data={apiDataInput} subTitle={'InputCodeInputProps'} showApi={false} />
        </div>
    );
};

export default ParaInputCode;
