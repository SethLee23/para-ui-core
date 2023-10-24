/**
 * @author linhd
 * @date 2022/8/2 10:38 AM
 * @description 远程数据懒加载分页
 */
import React, {FunctionComponent, useState} from 'react';
import Selector from 'src/Selector';
import CodeBox from '../../../components/codeBox';
import {SelectorReqLazyPaginationDemo} from '../codeString';
import {SelectorAnyJson} from "../../../../src/Selector/interface";
import {Delay} from "@paraview/lib";
import {Confirm, ToggleButtonGroup} from "../../../../src";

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

const SelectorReqLazyPagination: FunctionComponent = () => {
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
        item.child = item.data.child;
        return item;
    }

    /** 详情 */
    const clickDetail = (evt: React.MouseEvent, bol: boolean) => {
        setDetail(bol);
    }

    /** 渲染详情 */
    const detailRender = async (item: SelectorAnyJson) => {
        await Delay(1000);
        return item.mainTitle;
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
        return {data: {data: {list: data}}};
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
            code={SelectorReqLazyPaginationDemo}
            title={'远程数据懒加载分页'}
            components={{Confirm,ToggleButtonGroup,useState,Selector,Delay}}
            description={
                <div>
                    <p>1. 远程数据懒加载必须传入 isLazy=true 来告诉组件是懒加载。</p>
                    <p>2. 懒加载如果需要下级,必须通过 handNodeInfo 修改里面的item.child来告诉组件这一条数据是否具有下级。</p>
                    <p>3. 可以通过 params 来增加请求参数。</p>
                    <p>4. 可以结合本地数据的列子观看。</p>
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
                        },
                        {
                            value: undefined,
                            label: '无'
                        }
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
                    ctx={'demo'}
                    url={'/selector/lazy/pagination/list'}
                    isLazy={true}
                    pagination={true}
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

export default SelectorReqLazyPagination;

