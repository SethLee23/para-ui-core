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
    const onSearch = async (val: string) => {
        const {data, err} = await Get({
            url: '/selector/lazy/pagination/list',
            ctx: 'demo',
            params: {
                parentId: val
            }
        })
        if (err) return [];
        return data.data.list;
    }

    return (
        <CodeBox
            code={SelectorReqLazyPaginationDemo}
            title={'远程数据懒加载分页'}
            description={
                <div>
                    <p>1. 远程数据懒加载必须传入 isLazy=true 来告诉组件是懒加载。</p>
                    <p>2. 懒加载如果需要下级,必须通过 handNodeInfo 修改里面的item.child来告诉组件这一条数据是否具有下级。</p>
                    <p>3. 可以通过 params 来增加请求参数。</p>
                    <p>4. 可以结合本地数据的列子观看。</p>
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
                    //size={3}
                    //showbreadcrumbsHead={false}
                    breadcrumbsHead={{
                        label: '上海派拉',
                        value: ''
                    }}
                    handNodeInfo={handNodeInfo}
                    detail={true}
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
                    search={true}
                    searchTrigger={"onEnter"}
                    selectMode={"check"}
                    onSearch={onSearch}
                    onChange={onchange}
                />
            </div>
        </CodeBox>
    )
}

export default SelectorSearch;

