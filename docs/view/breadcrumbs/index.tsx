import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Breadcrumbs, {listOptions} from 'src/Breadcrumbs';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import AdvancedSet from "@para-ui/icons/AdvancedSet";
import {
    basicBreadcrumbs,
    iconBreadcrumbs,
    separatorBreadcrumbs,
    maxWidtnBreadcrumbs,
    moreBreadcrumbs,
    disabledBreadcrumbs
} from './codeString';
import apiData, {apiDataList} from './api';
import './index.scss';

const list: listOptions[] = [
    {
        label: '首级菜单',
    },
    {
        label: <>
            <AdvancedSet />
            <span>二级菜单</span>
        </>,
    },
    {
        label: '三级菜单三级菜单三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '五级菜单'
    }
];

const list1: listOptions[] = [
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

const list2: listOptions[] = [
    {
        label: '主页主页主页主页主页'
    },
    {
        label: '主页主页主页主页主页',
        maxWidth: '150px'
    },
    {
        label: '新建新建'
    }
];

const list3: listOptions[] = [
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

const list4: listOptions[] = [
    {
        label: '主页主页主页主页主页',
        disabled: true
    },
    {
        label: '管理管理管理',
        disabled: true
    },
    {
        label: '新建新建'
    }
];

const ParaBreadcrumbs: FunctionComponent = () => {
    const [separator, setSeparator] = useState<string>('/');

    const clickBtn = (type: any) => () => {
        setSeparator(type);
    }

    return (
        <CodeBox
            code={basicBreadcrumbs}
            title={'基本'}
            description={'基本。'}
        >
            <div style={{width: '100%'}}>
                <Breadcrumbs list={list} isBack={true}/>
            </div>
        </CodeBox>
    )

    return (
        <div className={'paraui-breadcrumbs-demo'}>
            <Title name={'面包屑'}>代码演示</Title>
            <CodeBox
                code={basicBreadcrumbs}
                title={'基本'}
                description={'基本。'}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list} />
                </div>
            </CodeBox>
            <CodeBox
                code={iconBreadcrumbs}
                title={'带图标'}
                description={'带图标。'}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list1} />
                </div>
            </CodeBox>
            <CodeBox
                code={separatorBreadcrumbs}
                title={'中间符号'}
                description={'中间符号。'}
            >
                <div className="para-breadcrumbs-item-btn">
                    <Button variant="outlined" onClick={clickBtn('/')}>/</Button>
                    <Button variant="outlined" onClick={clickBtn('>')}>{'>'}</Button>
                    <Button variant="outlined" onClick={clickBtn('-')}>-</Button>
                </div>
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list} separator={separator} />
                </div>
            </CodeBox>
            <CodeBox
                code={maxWidtnBreadcrumbs}
                title={'最大宽度'}
                description={'最大宽度, 设置maxWidth属性,控制没一项的最大宽度,超出鼠标移上去显示全部内容,也可以设置item每一项的maxWidth,来具体控制没一项宽度。'}
            >
                <Breadcrumbs list={list2} maxWidth={'100px'} />
            </CodeBox>
            <CodeBox
                code={moreBreadcrumbs}
                title={'超出...'}
                description={'缩小屏幕,可看到缩小模式。注意外部需要设置一个宽度,否则会出现问题。'}
            >
                <div className="para-breadcrumbs-more-box">
                    <Breadcrumbs list={list3}></Breadcrumbs>
                </div>
            </CodeBox>
            <CodeBox
                code={disabledBreadcrumbs}
                title={'禁用某一项'}
                description={'默认都可点击,item增加disabled属性,变成不可点击。'}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list4} />
                </div>
            </CodeBox>
            <APITable data={apiData} />
            <APITable data={apiDataList} showApi={false} subTitle={'listOptions'} />
        </div>
    );
};

export default ParaBreadcrumbs;
