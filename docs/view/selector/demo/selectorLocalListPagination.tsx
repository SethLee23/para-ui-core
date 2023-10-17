/**
 * @author linhd
 * @date 2022/8/2 10:38 AM
 * @description 本地全量数据平铺分页
 */
import React, {FunctionComponent, useState} from 'react';
import Selector from 'src/Selector';
import CodeBox from '../../../components/codeBox';
import {SelectorLocalListPaginationDemo} from '../codeString';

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
        key: '1-1-1-1',
        info: '1111',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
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
        info: '111',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        key: '1-1-2',
        info: '112',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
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
        info: '121',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        info: '122',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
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
        info: '131',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        info: '132',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        key: '1-3-3',
        info: '133',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

const SelectorLocalListPagination: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);

    /** 改变 */
    const onchange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val, node, rawData, 'onchange');
    }

    return (
        <CodeBox
            code={SelectorLocalListPaginationDemo}
            components={{Selector,useState}}
            title={'本地数据平铺分页'}
            description={
                <div>
                    <p>1. 平铺数据只需要传入平铺数组。</p>
                    <p>2. 可以通过 fieldConfig 来配置显示的图片,副标题,标签对应数据里面的字段的值。</p>
                    <p>3. 可以通过 showbreadcrumbsHead 隐藏面包屑。</p>
                    <p>4. 可以通过 selectMode 控制选择模式,默认不选择。复选框模式,可以通过 isAllCheck 隐藏全选按钮。</p>
                    <p>5. 可以通过 size 改变一页显示条数。</p>
                    <p>6. 组件的宽高是自适应组件外部容器的。</p>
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
                    selectMode={"check"}
                    data={data}
                    showbreadcrumbsHead={false}
                    pagination={true}
                    onChange={onchange}
                />
            </div>
        </CodeBox>
    )
}

export default SelectorLocalListPagination;

