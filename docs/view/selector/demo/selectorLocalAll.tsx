/**
 * @author linhd
 * @date 2022/8/2 10:38 AM
 * @description 本地全量数据集合
 */
import React, {FunctionComponent, useState} from 'react';
import Selector from 'src/Selector';
import {Confirm} from 'src/Modal';
import {SelectorAnyJson} from 'src/Selector/interface';
import {ToggleButtonGroup} from 'src/ToggleButton';
import CodeBox from '../../../components/codeBox';
import {SelectorLocalAllDemo} from '../codeString';
import {Delay} from '@paraview/lib';

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

const data1: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
]

const disabledMapping: any = {
    '1': false,
    '2': true,
    '3': ['1-1']
}

const SelectorLocal: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);
    const [nodeMode, setNodeMode] = useState<'leaf' | 'branch'>('leaf');
    const [groupRange, setGroupRange] = useState<'search' | 'list' | 'searchList'>('search');
    const [selectMode, setSelectMode] = useState<'check' | 'radio' | undefined>('check');
    const [layout, setLayout] = useState<'lr' | 'tb' | 'list'>('lr');
    const [disabled, setDisabled] = useState<any>('1');
    const [selectTip, setSelectTip] = useState<any>(false);
    const [detail, setDetail] = useState<boolean>(true);
    const [search, setSearch] = useState<boolean>(true);
    const [key, setKey] = useState<any>('');

    /** 改变 */
    const onchange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val, node, rawData, 'onchange');
    }

    /** 点击布局 */
    const clickLayout = (evt: React.MouseEvent, type: 'lr' | 'tb' | 'list') => {
        setLayout(type)
    }

    /** 点击节点模式 */
    const clickNodeMode = (evt: React.MouseEvent, type: 'leaf' | 'branch') => {
        setNodeMode(type);
        setKey(Math.random());
    }

    /** 点击节点模式 */
    const clickSelectMode = (evt: React.MouseEvent, type: 'check' | 'radio' | undefined) => {
        setSelectMode(type);
        setKey(Math.random());
    }

    /** 禁用 */
    const clickDisabled = (evt: React.MouseEvent, type: any) => {
        setDisabled(type);
    }

    /** 处理节点信息 */
    const handNodeInfo = (item: SelectorAnyJson) => {
        return item;
    }

    /** 详情 */
    const clickDetail = (evt: React.MouseEvent, bol: boolean) => {
        setDetail(bol);
    }

    /** 渲染详情 */
    const detailRender = async (item: SelectorAnyJson) => {
        await Delay(1000);
        return item.key;
    }

    /** 搜索 */
    const clickSearch = (evt: React.MouseEvent, type: boolean) => {
        setSearch(type);
        setKey(Math.random());
    }

    /** 搜索事件 */
    const onSearch = async (val: string) => {
        console.log(val);
        await Delay(1000);
        return {data: {data: data1}};
    }

    /** 点击分组 */
    const clickGroup = (evt: React.MouseEvent, type: 'search' | 'list' | 'searchList') => {
        setGroupRange(type);
        setKey(Math.random());
    }

    /** 选择提示 */
    const clickSelectTip = (evt: React.MouseEvent, type: boolean) => {
        setSelectTip(type);
        setKey(Math.random());
    }

    const warnWithPromise = async () => {
        return await Confirm.warn({
            title: '提示',
            content: '是否选中当前数据',
        });
    }

    /** 选择事件 返回true不会触发onchange */
    const onSelect = async (item: SelectorAnyJson | SelectorAnyJson[]) => {
        console.log(item, '选择事件')
        const bol = await warnWithPromise();
        return !bol;
    }

    return (
        <CodeBox
            code={SelectorLocalAllDemo}
            components={{useState,Selector,Confirm,ToggleButtonGroup,Delay}}
            title={'本地数据集合'}
            description={
                <div>
                    <p>1. 可以通过 nodeMode 来控制显示节点的模式,是叶子还是分支节点。</p>
                    <p>2. 可以通过 disabled 来控制禁用节点,可全部禁用,也可以控制只禁用某几个节点。</p>
                    <p>3. 可以通过 detail,detailRender 来控制是否显示详情, detailRender可以是函数,也可以是一个Promise, 可以异步等待渲染。</p>
                    <p>4. 可以通过 handNodeInfo 来强制控制节点渲染, 比如说控制节点类型,下级,详情,标签等,具体可以看这个参数定义。</p>
                    <p>5. 可以通过 handSelectorNodeInfo 强制控制选中数据, 比如说控制节点类型,下级,详情,标签等,具体可以看这个参数定义。</p>
                    <p>6. 可以通过 groupType 来设置分组类型, groupRange来设置分组作用范围。</p>
                    <p>7. 可以通过 search 来控制搜索是否显示,通过 onSearch 来控制搜索的数据,可以是函数,也可以是一个Promise。</p>
                    <p>8. 可以通过 onSelect 来控制是否选择,可以是函数,也可以是一个Promise, 返回true不触发onChange事件。</p>
                    <p>9. 可以通过 params 来增加请求参数。</p>
                </div>
            }
        >
            <div className="config-line">
                <p>布局</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: 'lr',
                            label: '左右'
                        },
                        {
                            value: 'tb',
                            label: '上下'
                        },
                        {
                            value: 'list',
                            label: '只有列表'
                        }
                    ]}
                    value={layout}
                    exclusive
                    onChange={clickLayout}
                />
            </div>
            <div className="config-line">
                <p>选择模式</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: 'check',
                            label: '复选'
                        },
                        {
                            value: 'radio',
                            label: '单选'
                        }/*,
                        {
                            value: undefined,
                            label: '无'
                        }*/
                    ]}
                    value={selectMode}
                    exclusive
                    onChange={clickSelectMode}
                />
            </div>
            <div className="config-line">
                <p>节点渲染方式(只有初始化首次渲染生效)</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: 'leaf',
                            label: '叶子节点'
                        },
                        {
                            value: 'branch',
                            label: '分级节点'
                        }
                    ]}
                    value={nodeMode}
                    exclusive
                    onChange={clickNodeMode}
                />
            </div>
            <div className="config-line">
                <p>禁用</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: '1',
                            label: '不禁用'
                        },
                        {
                            value: '2',
                            label: '禁用所有'
                        },
                        {
                            value: '3',
                            label: '禁用1-1'
                        }
                    ]}
                    value={disabled}
                    exclusive
                    onChange={clickDisabled}
                />
            </div>
            <div className="config-line">
                <p>详情</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: true,
                            label: '有'
                        },
                        {
                            value: false,
                            label: '无'
                        }
                    ]}
                    value={detail}
                    exclusive
                    onChange={clickDetail}
                />
            </div>
            <div className="config-line">
                <p>搜索</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: true,
                            label: '有'
                        },
                        {
                            value: false,
                            label: '无'
                        }
                    ]}
                    value={search}
                    exclusive
                    onChange={clickSearch}
                />
            </div>
            <div className="config-line">
                <p>分组范围</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: 'search',
                            label: '搜索区域'
                        },
                        {
                            value: 'list',
                            label: '列表区域'
                        },
                        {
                            value: 'searchList',
                            label: '列表+搜索'
                        }
                    ]}
                    value={groupRange}
                    exclusive
                    onChange={clickGroup}
                />
            </div>
            <div className="config-line">
                <p>选择提示</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: true,
                            label: '有'
                        },
                        {
                            value: false,
                            label: '无'
                        }
                    ]}
                    value={selectTip}
                    exclusive
                    onChange={clickSelectTip}
                />
            </div>
            <div style={{width: '100%', height: '500px'}}>
                <Selector
                    key={key}
                    layout={layout}
                    fieldConfig={{
                        img: 'img',
                        subTitle: 'subTitle',
                        tag: 'tag'
                    }}
                    value={val}
                    selectMode={selectMode}
                    data={data}
                    //breadcrumbs={false}
                    breadcrumbsHead={{
                        label: '上海派拉',
                        value: ''
                    }}
                    handNodeInfo={handNodeInfo}
                    nodeMode={nodeMode}
                    disabled={disabledMapping[disabled]}
                    detail={detail}
                    detailRender={detailRender}
                    groupType={[
                        {
                            label: '组织',
                            value: 'org'
                        },
                        {
                            label: '用户',
                            value: 'user'
                        }
                    ]}
                    groupRange={groupRange}
                    search={search}
                    onSearch={onSearch}
                    onSelect={selectTip ? onSelect : undefined}
                    onChange={onchange}
                />
            </div>
        </CodeBox>
    )
}

export default SelectorLocal;

