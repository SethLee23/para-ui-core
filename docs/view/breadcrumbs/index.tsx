import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Breadcrumbs from 'src/Breadcrumbs';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import AdvancedSet from "@para-ui/icons/AdvancedSet";
import {basicAutoTips} from './codeString';
import apiData from './api';
import './index.scss';

const list: any = [
    {
        label: '主页11111111111111111',
        disabled: true
    },
    {
        label: '管理',
        disabled: true
    },
    {
        label: '新建'
    }
];

const list1: any = [
    {
        label: <>
            <AdvancedSet />
            <span>主页</span>
        </>
    },
    {
        label: <>
            <AdvancedSet />
            <span>管理</span>
        </>
    },
    {
        label: <>
            <AdvancedSet />
            <span>新建</span>
        </>
    }
];

const list2: any = [
    {
        label: '主页'
    },
    {
        label: '管理'
    },
    {
        label: '新建'
    }
];

const list3: any = [
    {
        label: '主页'
    },
    {
        label: '组织部门'
    },
    {
        label: '用户管理'
    },
    {
        label: '新建用户表单'
    },
    {
        label: '新建组织表单'
    },
    {
        label: '当前菜单'
    }
];

const ParaBreadcrumbs: FunctionComponent = () => {
    const [separator, setSeparator] = useState<string>('/');

    const clickBtn = (type: any) => () => {
        setSeparator(type);
    }

    return (
        <div className={'paraui-breadcrumbs-demo'}>
            <Title name={'面包屑'}>代码演示</Title>
            <CodeBox
                code={basicAutoTips}
                title={'基本'}
                description={'基本。'}
            >
                <Breadcrumbs list={list} maxWidth={'100px'}/>
            </CodeBox>
            <CodeBox
                code={basicAutoTips}
                title={'带图标'}
                description={'带图标。'}
            >
                <Breadcrumbs list={list1} />
            </CodeBox>
            <CodeBox
                code={basicAutoTips}
                title={'中间符号'}
                description={'中间符号。'}
            >
                <div className="para-breadcrumbs-item-btn">
                    <Button variant="outlined" onClick={clickBtn('/')}>/</Button>
                    <Button variant="outlined" onClick={clickBtn('>')}>{'>'}</Button>
                    <Button variant="outlined" onClick={clickBtn('-')}>-</Button>
                </div>
                <Breadcrumbs list={list2} separator={separator} />
            </CodeBox>
            <CodeBox
                code={basicAutoTips}
                title={'超出...'}
                description={'超出...。'}
            >
                <div className="para-breadcrumbs-more-box">
                    <Breadcrumbs list={list3}></Breadcrumbs>
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaBreadcrumbs;
