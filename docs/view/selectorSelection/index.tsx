import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {btnType, btnWithIcon, btnSize, btnWithLoading, btnDisabled, btnDanger, splitButton} from './codeString';
import apiData, {splitApiData} from './api';
import Search from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Copy from "@para-ui/icons/Copy";
import Selector from 'src/Selector';
import './index.scss';

//按钮
const ParaButton: FunctionComponent = () => {
    const [val, setVal] = React.useState<any>([]);
    const data: any = [
        {
            label: '1-1',
            key: '1-1',
            info: '11',
            img: '/asset/62fd7.png',
            subTitle: '副标题',
            tag: '标签',
            type: 'org'
        },
    ];

    const onChange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val);
    }

    return (
        <div className={'paraui-button-demo'}>
            <Title name={'按钮'}>代码演示</Title>
            <CodeBox code={btnType} title={'按钮类型'} description={'主按钮、次按钮、文本按钮'}>
                <Selector
                    layout={'list'}
                    search={true}
                    selectMode={'check'}
                    fieldConfig={{
                        img: 'img',
                        subTitle: 'subTitle',
                        tag: 'tag'
                    }}

                    data={data}
                    breadcrumbsHead={{
                        label: '上海派拉',
                        value: ''
                    }}
                    value={val}
                    onChange={onChange}
                />

            </CodeBox>
            <APITable data={apiData}/>
            <APITable data={splitApiData} showApi={false} subTitle={'分体式按钮'}/>
        </div>
    );
};

export default ParaButton;
