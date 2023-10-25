/**
 * @author linhd
 * @date 2022/8/2 10:38 AM
 * @description 远程数据懒加载分页
 */
import React, {FunctionComponent, useState} from 'react';
import Selector from 'src/Selector';
import CodeBox from '../../../components/codeBox';
import {SelectorSearchDemo} from '../codeString';
import {SearchFuncProps, SelectorAnyJson} from "../../../../src/Selector/interface";
import {Delay, Get} from "@paraview/lib";

const SelectorSearch: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);

    /** 改变 */
    const onchange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val, node, rawData, 'onchange');
    }

    /** 处理节点信息 */
    const handNodeInfo = (item: SelectorAnyJson) => {
        item.child = item.data.child;
        return item;
    }

    /** 渲染详情 */
    const detailRender = async (item: SelectorAnyJson) => {
        await Delay(1000);
        return item.mainTitle;
    }

    /** 搜索事件 */
    const onSearch = async (val: string, param: SearchFuncProps) => {
        const result: any = await Get({
            url: '/selector/lazy/pagination/list',
            ctx: 'demo',
            params: {
                parentId: val
            }
        })
        return result;
    }

    return (
        <CodeBox
            code={SelectorSearchDemo}
            components={{
                Selector,Delay,Get,useState
            }}
            title={'远程数据自带搜索'}
            description={
                <div>
                    <p>1. 默认搜索会取url做搜索地址, 搜索值为searchKey</p>
                    <p>2. 可以通过 paramsCallback 来修改请求参数</p>
                    <p>3. 可以通过 onSearch 自定义搜索 </p>
                </div>
            }
        >
            <div style={{width: '100%', height: '500px'}}>
                <Selector
                    fieldConfig={{
                        img: 'img',
                        subTitle: 'subTitle',
                        tag: 'tag'
                    }}
                    value={val}
                    ctx={'demo'}
                    url={'/selector/lazy/pagination/list'}
                    nodeMode={"leaf"}
                    isLazy={true}
                    pagination={true}
                    breadcrumbsHead={{
                        label: '上海派拉',
                        value: ''
                    }}
                    handNodeInfo={handNodeInfo}
                    detail={true}
                    detailRender={detailRender}
                    search={true}
                    searchTrigger={"onEnter"}
                    selectMode={"check"}
                    //onSearch={onSearch}
                    onChange={onchange}
                />
            </div>
        </CodeBox>
    )
}

export default SelectorSearch;

