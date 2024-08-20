import React, {FunctionComponent, useState} from 'react';
import {$prefixCls} from 'src/GlobalContext/constant';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicRangeInput, sizeRangeInput, warningRangeInput} from './codeString';
import apiData from './api';
import './index.scss';

const ParaRangeInput: FunctionComponent = () => {

    return (
        <div className={`paraui-range-input-demo ${$prefixCls}-form`}>
            <Title name={'范围输入框'}>代码演示</Title>
            <CodeBox
                code={basicRangeInput}
                components={{useState}}
                title={'基本'}
                description={'基本。'}
            >
            </CodeBox>
            <CodeBox
                code={sizeRangeInput}
                components={{useState}}
                title={"二种大小"}
                description={
                    "我们为 <RangeInput /> 输入框定义了二种尺寸（大(默认)、中），高度分别为 32px 和 28px。"
                }
            >
            </CodeBox>
            <CodeBox
                code={warningRangeInput}
                components={{useState}}
                title={"警告提示语"}
                description={"警告提示语"}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaRangeInput;
