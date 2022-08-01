import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Selector from 'src/Selector';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSelector} from './codeString';
import apiData from './api';
import {Delay} from '@paraview/lib';
import './index.scss';

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    }
];

const data1: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'org'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '哈哈',
        tag: '哈哈',
        type: 'user'
    }
];

const data2: any = [];

const handData = () => {
    const json: any = {};
    for (let i = 0, l = data1.length; i < l; i++) {
        const item: any = data1[i];
        json[item.key] = item;
    }
    for (let i = 0, l = data1.length; i < l; i++) {
        const item: any = data1[i];
        if (item.parentId) {
            if (!json[item.parentId].children) json[item.parentId].children = [];
            json[item.parentId].children.push(item)
        } else {
            data2.push(item);
        }
    }
}

handData();

const ParaSelector: FunctionComponent = () => {
    const [val, setVal] = useState<any>([/*{
        img: "/asset/62fd7.png",
        key: "1-0",
        label: "1-0",
        subTitle: "副标题0",
        tag: "标签0"
    }*/]);

    const handNodeInfo = (item: any) => {
        item.child = item.data.child;
        //item.type = 'user'
        //item.leaf = false;
        return item;
    }

    const detailRender = async (item?: any) => {
        await Delay(1000)
        return '林海东'
    }

    const onchange = (val: any, node: any, rawData: any) => {
        setVal(val);
        console.log(val, node, rawData, 'onchange');
    }

    const onSelect = (item: any, bol: boolean, isAllCheck: boolean) => {
        console.log(item, bol, isAllCheck)
    }

    const onSearch = async () => {
        await Delay(1000)
        return data;
    }

    return (
        <div className={'paraui-selector-demo paraui-form'}>
            <Title name={'选择器'}>代码演示</Title>
            <CodeBox
                code={basicSelector}
                title={'基本'}
                description={'本地全量数据。'}
            >
                <div style={{height: '500px'}}>
                    <Selector
                        layout={"lr"}
                        ctx={'demo'}
                        url={'/selector/lazy/pagination/list'}
                        isLazy={true}
                        pagination={true}
                        size={10}
                        handNodeInfo={handNodeInfo}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        detail={true}
                        search={true}
                        value={val}
                        detailRender={detailRender}
                        groupType={[
                            {
                                label: '用户',
                                value: 'user'
                            },
                            {
                                label: '组织',
                                value: 'org'
                            }
                        ]}
                        disabled={['1-0']}
                        onChange={onchange}
                        onSelect={onSelect}
                        onSearch={onSearch}
                        //nodeMode={"leaf"}
                        //isAllCheck={false}
                    />
                    {/*<Selector
                        layout={"lr"}
                        ctx={'demo'}
                        url={'/selector/lazy/list'}
                        isLazy={true}
                        pagination={false}
                        handNodeInfo={handNodeInfo}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        detail={true}
                        search={true}
                        value={val}
                        detailRender={detailRender}
                        onChange={onchange}
                        //nodeMode={"leaf"}
                        //isAllCheck={false}
                    />*/}
                    {/*<Selector
                        layout={"lr"}
                        ctx={'demo'}
                        url={'/selector/list'}
                        handNodeInfo={handNodeInfo}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        detail={true}
                        search={true}
                        value={val}
                        detailRender={detailRender}
                        onChange={onchange}
                        //nodeMode={"leaf"}
                        //isAllCheck={false}
                    />*/}
                    {/*<Selector
                        layout={"lr"}
                        data={data}
                        handNodeInfo={handNodeInfo}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        detail={true}
                        search={true}
                        value={val}
                        detailRender={detailRender}
                        onChange={onchange}
                        groupType={[
                            {
                                label: '用户',
                                value: 'user'
                            },
                            {
                                label: '组织',
                                value: 'org'
                            }
                        ]}
                        //nodeMode={"leaf"}
                        //isAllCheck={false}
                        onSearch={onSearch}
                    />*/}
                </div>
                <br/>
                <div style={{height: '500px'}}>
                    <Selector
                        layout={"tb"}
                        ctx={'demo'}
                        url={'/selector/lazy/pagination/list'}
                        isLazy={true}
                        pagination={true}
                        size={10}
                        handNodeInfo={handNodeInfo}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        selectMode={"check"}
                        detail={true}
                        search={true}
                        value={val}
                        detailRender={detailRender}
                        groupType={[
                            {
                                label: '用户',
                                value: 'user'
                            },
                            {
                                label: '组织',
                                value: 'org'
                            }
                        ]}
                        disabled={['1-0']}
                        onChange={onchange}
                        onSelect={onSelect}
                        onSearch={onSearch}
                        //nodeMode={"leaf"}
                        //isAllCheck={false}
                    />
                    {/*<Selector
                        layout={"tb"}
                        data={data2}
                        handNodeInfo={handNodeInfo}
                        fieldConfig={{
                            img: 'img',
                            subTitle: 'subTitle',
                            tag: 'tag'
                        }}
                        groupType={[
                            {
                                label: '用户',
                                value: 'user'
                            },
                            {
                                label: '组织',
                                value: 'org'
                            }
                        ]}
                        selectMode={"check"}
                        detail={true}
                        value={val}
                        detailRender={detailRender}
                        nodeMode={"leaf"}
                        onChange={onchange}
                        //isAllCheck={false}
                    />*/}
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelector;
