import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import Cascader from 'src/Cascader';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicCascader,
    valueCascader,
    customJoinCascader,
    customExpandIconCascader,
    disabledCascader,
    triggerCascader,
    downChangeCascader,
    changeUpdateCascader,
    customFieldCascader,
    placeholderCascader,
    loadCascader,
    iconCascader,
    childrenCascader,
} from './codeString';
import apiData, { apiOptionData } from './api';
import './index.scss';
import More from '@para-ui/icons/More';

const data = [
    {
        'label': '福建',
        'value': 'fj',
        'children': [{
            'label': '福州',
            'value': 'fuzhou',
            'children': [{
                'label': '马尾',
                'value': 'mawei',
            }],
        }, {
            'label': '泉州',
            'value': 'quanzhou',
        }],
    }, {
        'label': '浙江',
        'value': 'zj',
        'children': [{
            'label': '杭州',
            'value': 'hangzhou',
            'children': [{
                'label': '余杭',
                'value': 'yuhang',
            }],
        }],
    }, {
        'label': '北京',
        'value': 'bj',
        'children': [{
            'label': '朝阳区',
            'value': 'chaoyang',
        }, {
            'label': '海淀区',
            'value': 'haidian',
        }],
    }
];
const addressOptions = [
    {
        label: '福建',
        isLeaf: false,
        value: 'fj',
    },
    {
        label: '浙江',
        isLeaf: false,
        value: 'zj',
    },
];

const ParaCascader: FunctionComponent = () => {

    return (
        <div className={'paraui-cascader-demo'}>
            <Title name={'级联选择器'}>代码演示</Title>
            <CodeBox
                code={basicCascader}
                title={'基本'}
                description={'基本。'}
            >
                <Cascader data={data} onChange={(val) => {
                    console.log(val)
                }} />
            </CodeBox>
            <CodeBox
                code={valueCascader}
                title={'带默认值'}
                description={'带默认值。'}
            >
                <Cascader data={data}
                    value={['fj', 'fuzhou', 'mawei']}
                    onChange={(val, o) => {
                        console.log(val)
                        console.log(o)
                    }} />
            </CodeBox>
            <CodeBox
                code={customJoinCascader}
                title={'自定义分隔符:如 - '}
                description={'自定义分隔符:如 - 。'}
            >
                <Cascader data={data}
                    expandJoin=" - "
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                code={customExpandIconCascader}
                title={'自定义箭头'}
                description={'自定义箭头。'}
            >
                <Cascader data={data}
                    expandIcon={<span>&gt;</span>}
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                code={disabledCascader}
                title={'禁用状态'}
                description={'禁用状态 。'}
            >
                <Cascader data={data} disabled />
            </CodeBox>
            <CodeBox
                code={triggerCascader}
                title={'触发选择：hover | click'}
                description={'触发选择：hover | click。'}
            >
                <Cascader data={data}
                    expandTrigger="hover"
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                code={downChangeCascader}
                title={'级联是否触发'}
                description={'级联是否触发 。'}
            >
                <Cascader data={data}
                    onDropdownVisibleChange={(visible) => {
                        console.log(visible)
                        alert(visible ? '显示' : '隐藏')
                    }}
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                code={changeUpdateCascader}
                title={'每次选则触发修改'}
                description={'每次选则触发修改 。'}
            >
                <Cascader data={data}
                    changeOnSelect
                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                code={customFieldCascader}
                title={'自定义级联字段'}
                description={'自定义级联字段 。'}
            >
                <Cascader data={data} onChange={(val) => {
                    console.log(val)
                }} />
            </CodeBox>
            <CodeBox
                code={placeholderCascader}
                title={'自定义placeholder'}
                description={'自定义placeholder 。'}
            >
                <Cascader data={data} placeholder="来选我呀" onChange={(val) => {
                    console.log(val)
                }} />
            </CodeBox>
            <CodeBox
                code={loadCascader}
                title={'动态加载数据'}
                description={'动态加载数据 。'}
            >
                <Cascader data={addressOptions}
                    loadData={(selectedOptions) => {
                        console.log(selectedOptions)
                        const targetOption = selectedOptions[selectedOptions.length - 1];
                        targetOption.loading = true;
                        // 动态加载下级数据
                        return new Promise((resolve) => {
                            setTimeout(() => {
                                targetOption.loading = false;
                                targetOption.children = [
                                    {
                                        label: `${targetOption.label}动态加载1`,
                                        value: 'dynamic1',
                                        isLeaf: false

                                    },
                                    {
                                        label: `${targetOption.label}动态加载2`,
                                        value: 'dynamic2',
                                    },
                                ];
                                resolve(targetOption);
                            }, 1000);
                        })
                    }}

                    onChange={(val) => {
                        console.log(val)
                    }} />
            </CodeBox>
            <CodeBox
                code={iconCascader}
                title={'自定义加载icon'}
                description={'自定义加载icon 。'}
            >
                <Cascader data={addressOptions}
                    loadData={(selectedOptions) => {
                        console.log(selectedOptions)
                        const targetOption = selectedOptions[selectedOptions.length - 1];
                        targetOption.loading = true;
                        // 动态加载下级数据
                        return new Promise((resolve) => {
                            setTimeout(() => {
                                targetOption.loading = false;
                                targetOption.children = [
                                    {
                                        label: `${targetOption.label}动态加载1`,
                                        value: 'dynamic1',
                                        isLeaf: false

                                    },
                                    {
                                        label: `${targetOption.label}动态加载2`,
                                        value: 'dynamic2',
                                    },
                                ];
                                resolve(targetOption);
                            }, 1000);
                        })
                    }}

                    onChange={(val) => {
                        console.log(val)
                    }}
                    loadingIcon="loading..."
                />
            </CodeBox>
            <CodeBox
                code={childrenCascader}
                title={'自定义子节点'}
                description={'自定义子节点 。'}
            >
                <Cascader data={data} placeholder="来选我呀" onChange={(val) => {
                    console.log(val)
                }} >
                    <More />
                </Cascader>
            </CodeBox>
            <APITable data={apiData} subTitle={'CascaderProps'} />
            <APITable data={apiOptionData} subTitle={'Option'} showApi={false} />
        </div>
    );
};

export default ParaCascader;
