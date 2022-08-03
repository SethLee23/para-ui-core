import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import SelectorPicker from 'src/SelectorPicker';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {btnType} from './codeString';
import apiData, {splitApiData} from './api';
import './index.scss';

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
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

//按钮
const ParaSelectorPicker: FunctionComponent = () => {
    const [val, setVal] = React.useState<any>([]);

    return (
        <div className={'paraui-selector-picker'}>
            <Title name={'下拉选择器'}>代码演示</Title>
            <CodeBox code={btnType} title={'按钮类型'} description={'基本'}>
                <SelectorPicker
                    label={'下拉选择器'}
                    selectorProps={{
                        fieldConfig: {
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        },
                        selectMode: 'check',
                        data,
                        breadcrumbsHead: {
                            label: '上海派拉',
                            value: ''
                        }
                    }}
                />
            </CodeBox>
            <APITable data={apiData} />
            <APITable data={splitApiData} showApi={false} subTitle={'分体式按钮'} />
        </div>
    );
};

export default ParaSelectorPicker;
