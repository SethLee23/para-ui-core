/**
 * @author linhd
 * @date 2022/8/2 10:38 AM
 * @description 远程数据懒加载不分页
 */
import React, {FunctionComponent, useState} from 'react';
import Selector from 'src/Selector';
import CodeBox from '../../../components/codeBox';
import {SelectorReqLazyDemo} from '../codeString';
import {ToggleButtonGroup} from "../../../../src";
import {SelectorAnyJson} from "../../../../src/Selector/interface";

const SelectorReqLazy: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);

    /** 处理节点信息 */
    const handNodeInfo = (item: SelectorAnyJson) => {
        item.child = item.data.child;
        return item;
    }

    /** 改变 */
    const onchange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val, node, rawData, 'onchange');
    }

    return (
        <CodeBox
            code={SelectorReqLazyDemo}
            title={'远程数据懒加载不分页'}
            description={
                <div>
                    <p>1. 远程数据懒加载必须传入 isLazy=true 来告诉组件是懒加载。</p>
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
                    url={'/selector/lazy/list'}
                    isLazy={true}
                    selectMode={"check"}
                    handNodeInfo={handNodeInfo}
                    breadcrumbsHead={{
                        label: '上海派拉',
                        value: ''
                    }}
                    onChange={onchange}
                />
            </div>
        </CodeBox>
    )
}

export default SelectorReqLazy;

