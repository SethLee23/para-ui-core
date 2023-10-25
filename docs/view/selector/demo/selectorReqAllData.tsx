/**
 * @author linhd
 * @date 2022/8/2 10:38 AM
 * @description 远程全量数据
 */
import React, {FunctionComponent, useState} from 'react';
import Selector from 'src/Selector';
import CodeBox from '../../../components/codeBox';
import {SelectorReqAllDataDemo} from '../codeString';
import {ToggleButtonGroup} from "../../../../src";

const SelectorReqAllData: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);
    const [pagination, setPagination] = useState<any>(false);
    const [key, setKey] = useState<any>('');

    /** 改变 */
    const onchange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val, node, rawData, 'onchange');
    }

    const clickPagination = (evt: React.MouseEvent, type: boolean) => {
        setPagination(type);
        setKey(Math.random());
    }

    return (
        <CodeBox
            code={SelectorReqAllDataDemo}
            components={{Selector,useState,ToggleButtonGroup}}
            title={'远程全量数据'}
            description={
                <div>
                    <p>1. 接口返回数据。 可以返回平铺的,也可以直接传入树结构的数据。</p>
                    <p>2. 当前模式,如果需要分页,组件里面自动会根据数据来做分页。</p>
                    <p>3. 跟本地数据全量功能类似。</p>
                </div>
            }
        >
            <div className="config-line">
                <p>分页</p>
                <ToggleButtonGroup
                    data={[
                        {
                            value: true,
                            label: '分页'
                        },
                        {
                            value: false,
                            label: '不分页'
                        }
                    ]}
                    value={pagination}
                    exclusive
                    onChange={clickPagination}
                />
            </div>
            <div style={{width: '100%', height: '500px'}}>
                <Selector
                    key={key}
                    fieldConfig={{
                        img: 'img',
                        subTitle: 'subTitle',
                        tag: 'tag'
                    }}
                    value={val}
                    ctx={'demo'}
                    url={'/selector/list'}
                    selectMode={"check"}
                    pagination={pagination}
                    size={2}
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

export default SelectorReqAllData;

