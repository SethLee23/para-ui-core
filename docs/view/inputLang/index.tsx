import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import InputLang from 'src/InputLang';
import {$prefixCls} from 'src/GlobalContext/constant';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicInputLang, customInputLang, customOutputInputLang, sizeInputLang} from './codeString';
import apiData from './api';
import './index.scss';

const ParaInputLang: FunctionComponent = () => {
    return (
        <div className={`paraui-input-lang-demo ${$prefixCls}-form`}>
            <Title name={'国际化输入框'}>代码演示</Title>
            <CodeBox
                components={{InputLang, useState}}
                code={basicInputLang}
                title={'基本'}
                description={'默认语言列表有中文跟英文。'}
            >
            </CodeBox>
            <CodeBox
                code={sizeInputLang}
                title={'尺寸'}
                components={{InputLang, useState}}
                description={'尺寸。'}
            >
            </CodeBox>
            <CodeBox
                code={customInputLang}
                title={'自定义语言列表'}
                components={{InputLang, useState}}
                description={'自定义语言列表, langList 下拉选项。'}
            >
            </CodeBox>
            <CodeBox
                code={customOutputInputLang}
                title={'自定义输出类型'}
                components={{InputLang, useState}}
                description={<>
                    <p>1、 typeOutput 控制输出类型</p>
                    <p>2、 i8n 数据是否具有_i18n字段</p>
                </>}
            >
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaInputLang;
