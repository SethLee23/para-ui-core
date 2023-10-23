import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Breadcrumbs, {listOptions} from 'src/Breadcrumbs';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import AdvancedSet from "@para-ui/icons/AdvancedSet";
import ArrowLeft from "@para-ui/icons/ArrowLeft";
import {
    basicBreadcrumbs,
    numBreadcrumbs,
    separatorIconBreadcrumbs,
    shrinkBreadcrumbs,
    widthBreadcrumbs,
    disabledBreadcrumbs,
    backBreadcrumbs
} from './codeString';
import apiData, {apiDataList} from './api';
import './index.scss';

const list: listOptions[] = [
    {
        label: '首级菜单',
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const list1: listOptions[] = [
    {
        label: <>
            <AdvancedSet />
            <span>首页菜单</span>
        </>,
    },
    {
        label: '二级菜单二级菜单二级菜单',
    },
    {
        label: <>
            <AdvancedSet />
            <span>首页菜单</span>
        </>
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const list2: listOptions[] = [
    {
        label: '首级菜单',
        disabled: true,
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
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

    const clickItem = (item: listOptions) => {
        console.log(item)
    }

    return (
        <div className={'paraui-breadcrumbs-demo'}>
            <Title name={'面包屑'}>代码演示</Title>
            <CodeBox
                code={basicBreadcrumbs}
                components={{Breadcrumbs,useState,AdvancedSet,ArrowLeft}}
                title={'基本'}
                description={<div>
                    <p>1. 默认超过3个菜单,才会自动收缩</p>
                    <p>2. isBack 来控制是否显示返回按钮,默认点击返回按钮相当于点击面包屑倒数第二个,所以list长度必须大于2,否则点击返回不生效</p>
                    <p>3. 如果传入 onBack 事件, 返回事件就自己控制</p>
                    <p>4. 默认收缩到保留第一个,跟最后两个, 可以通过minNum来控制最后保留几个</p>
                    <p>5. 默认每个面包屑的最大宽度为160px, 可以通过 maxWidth 自定义</p>
                </div>}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list} isBack={true} onClickItem={clickItem} />
                </div>
            </CodeBox>
            <CodeBox
                code={numBreadcrumbs}
                title={'控制收缩个数'}
                components={{Breadcrumbs,useState,AdvancedSet,ArrowLeft}}
                description={<div>
                    <p>1. 可以通过 minNum 来控制最后保留几个面包屑</p>
                </div>}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list} minNum={0} isBack={true} onClickItem={clickItem} />
                </div>
            </CodeBox>
            <CodeBox
                code={separatorIconBreadcrumbs}
                components={{Breadcrumbs,useState,Button,AdvancedSet,ArrowLeft}}
                title={'带图标, 中间符号'}
                description={'中间符号。'}
            >
                <div className="para-breadcrumbs-item-btn">
                    <Button variant="outlined" onClick={clickBtn('/')}>/</Button>
                    <Button variant="outlined" onClick={clickBtn('>')}>{'>'}</Button>
                    <Button variant="outlined" onClick={clickBtn('-')}>-</Button>
                </div>
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list1} separator={separator} isBack={true} onClickItem={clickItem} />
                </div>
            </CodeBox>
            <CodeBox
                code={shrinkBreadcrumbs}
                components={{Breadcrumbs,useState,AdvancedSet,ArrowLeft}}
                title={'不自动收缩'}
                description={<div>
                    <p>1. isShrink 来控制是否自动收缩 </p>
                </div>}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list} isShrink={false} isBack={true} onClickItem={clickItem} />
                </div>
            </CodeBox>
            <CodeBox
                code={widthBreadcrumbs}
                components={{Breadcrumbs,useState,AdvancedSet,ArrowLeft}}
                title={'自定义宽度'}
                description={<div>
                    <p>1. 通过设置maxWidth控制长度 </p>
                    <p>2. 也可以设置list里面每一项的maxWidth来控制(优先级大于全局的maxWidth) </p>
                </div>}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list} isBack={true} maxWidth={'100px'} onClickItem={clickItem} />
                </div>
            </CodeBox>
            <CodeBox
                code={disabledBreadcrumbs}
                components={{Breadcrumbs,useState,AdvancedSet,ArrowLeft}}
                title={'禁用项'}
                description={<div>
                    <p>2. 可以设置list里面每一项的disabled来控制是否禁用 </p>
                </div>}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs list={list2} isBack={true} onClickItem={clickItem} />
                </div>
            </CodeBox>
            <CodeBox
                code={backBreadcrumbs}
                components={{Breadcrumbs,useState,AdvancedSet,ArrowLeft}}
                title={'自定义返回内容'}
                description={<div>
                    <p>1. 可以通过 backRender 来自定义返回内容</p>
                </div>}
            >
                <div style={{width: '100%'}}>
                    <Breadcrumbs
                        list={list}
                        isBack={true}
                        onClickItem={clickItem}
                        backRender={(
                            <>
                                <ArrowLeft />
                                <span>返回上级</span>
                            </>
                        )}
                    />
                </div>
            </CodeBox>
            <APITable data={apiData} />
            <APITable data={apiDataList} showApi={false} subTitle={'listOptions'} />
        </div>
    );
};

export default ParaBreadcrumbs;
