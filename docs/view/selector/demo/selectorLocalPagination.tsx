/**
 * @author linhd
 * @date 2022/8/2 10:38 AM
 * @description 本地全量数据分页
 */
import React, {FunctionComponent, useState} from 'react';
import Selector from 'src/Selector';
import CodeBox from '../../../components/codeBox';
import {SelectorLocalPaginationDemo} from '../codeString';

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
    },
    {
        label: '1-4',
        key: '1-4',
        info: '14',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-5',
        key: '1-5',
        info: '15',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-6',
        key: '1-6',
        info: '16',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-7',
        key: '1-7',
        info: '17',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-8',
        key: '1-8',
        info: '18',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-9',
        key: '1-9',
        info: '13',
        img: './selector.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

const SelectorLocalPagination: FunctionComponent = () => {
    const [val, setVal] = useState<any>([]);

    /** 改变 */
    const onchange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val, node, rawData, 'onchange');
    }

    return (
        <CodeBox
            code={SelectorLocalPaginationDemo}
            components={{Selector,useState}}
            title={'本地数据分级分页'}
            description={
                <div>
                    <p>1. 本地全量数据。存在上下级的。</p>
                    <p>2. 可以通过 fieldConfig 来配置显示的图片,副标题,标签对应数据里面的字段的值。</p>
                    <p>3. 可以通过 breadcrumbsHead 来配置面包屑的第一级, 默认显示的"根", 里面的value, 如果是请求,会带到参数里面。</p>
                    <p>4. 可以通过 selectMode 控制选择模式,默认不选择。</p>
                    <p>5. 可以通过 size 改变一页显示条数。</p>
                    <p>5. 组件的宽高是自适应组件外部容器的。</p>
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
                    pagination={true}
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

export default SelectorLocalPagination;

