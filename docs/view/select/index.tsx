import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Select from 'src/Select';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSelect, searchSelect, inputSelect} from './codeString';
import apiData from './api';
import './index.scss';
import ButtonGroup from "../../../src/ButtonGroup";

const list: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: 'casd234',
        value: 'casd234'
    },
    {
        label: 'casd434',
        value: 'casd434'
    },
    {
        label: '选项三3',
        value: '选项三3',
        children: [
            {
                label: '选项三3-1',
                value: '选项三3-1',
            },
            {
                label: '选项三3-2',
                value: '选项三3-2',
            },
            {
                label: '选项三3-3',
                value: '选项三3-3',
            }
        ]
    },
    {
        label: '选项三4',
        value: '选项三4',
        children: [
            {
                label: '选项三4-1',
                value: '选项三4-1',
            },
            {
                label: '选项三4-2',
                value: '选项三4-2',
            },
            {
                label: '选项三4-3',
                value: '选项三4-3',
            }
        ]
    }
];

const list1: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: 'casd234',
        value: 'casd234'
    },
    {
        label: 'casd434',
        value: 'casd434'
    },
];

const ParaSelect: FunctionComponent = () => {
    const [valueCheck, setValueCheck] = useState<any>([]);
    const [valueRadio, setValueRadio] = useState<any>('');
    const [valueCheck1, setValueCheck1] = useState<any>([]);
    const [valueRadio1, setValueRadio1] = useState<any>('');
    const [size, setSize] = useState<any>('large');

    const clickBtnSize = (item: any) => {
        setSize(item.value)
    }

    const changeRadio = (val: any, e: any) => {
        setValueRadio(val);
    }

    const changeCheck = (val: any, e: any) => {
        setValueCheck(val);
    }

    const changeRadio1 = (val: any, e: any) => {
        setValueRadio1(val);
    }

    const changeCheck1 = (val: any, e: any) => {
        setValueCheck1(val);
    }

    const fetchSuggestions = (val: string, cb: Function) => {
        const data: any[] = [];
        for (let i = 0, l = list1.length; i < l; i++) {
            const item = list1[i];
            if ((item.value.toString()).indexOf(val) !== -1) data.push(item);
        }
        setTimeout(() => {
            cb(data);
        }, 1000)
    }

    return (
        <div className={'paraui-select-demo'}>
            <Title name={'下拉框'}>代码演示</Title>
            <CodeBox
                code={basicSelect}
                title={'基本'}
                description={'最简单的用法。'}
            >
                <div style={{marginBottom: '20px'}}>
                    <ButtonGroup
                        mode={'text'}
                        onClick={clickBtnSize}
                        data={[
                            {
                                text: '小(small)',
                                value: 'small'
                            },
                            {
                                text: '中(medium)',
                                value: 'medium'
                            },
                            {
                                text: '大(large)',
                                value: 'large'
                            },
                        ]}
                    />
                </div>
                <div className="paraui-select-demo-item">
                    <h3>单选</h3>
                    <Select
                        label={'下拉框'}
                        placeholder={'请选择'}
                        list={list}
                        size={size}
                    />
                    <Select
                        label={'下拉框(超出换行)'}
                        placeholder={'请选择'}
                        list={list}
                        overLine={true}
                        size={size}
                    />
                    <Select
                        label={'下拉框(必填)'}
                        placeholder={'请选择'}
                        list={list}
                        required={true}
                        size={size}
                    />
                    <Select
                        label={'下拉框(禁用)'}
                        placeholder={'请选择'}
                        list={list}
                        disabled={true}
                        size={size}
                    />
                    <Select
                        label={'下拉框(错误)'}
                        placeholder={'请选择'}
                        list={list}
                        error={true}
                        helperText={'请选择'}
                        size={size}
                    />
                </div>
                <div className="paraui-select-demo-item">
                    <h3>多选</h3>
                    <Select
                        label={'下拉框'}
                        placeholder={'请选择'}
                        list={list}
                        multiple={true}
                        size={size}
                    />
                    <Select
                        label={'下拉框(超出换行)'}
                        placeholder={'请选择'}
                        list={list}
                        overLine={true}
                        multiple={true}
                        size={size}
                    />
                    <Select
                        label={'下拉框(必填)'}
                        placeholder={'请选择'}
                        list={list}
                        required={true}
                        multiple={true}
                        size={size}
                    />
                    <Select
                        label={'下拉框(禁用)'}
                        placeholder={'请选择'}
                        list={list}
                        disabled={true}
                        multiple={true}
                        size={size}
                    />
                    <Select
                        label={'下拉框(错误)'}
                        placeholder={'请选择'}
                        list={list}
                        error={true}
                        helperText={'请选择'}
                        multiple={true}
                        size={size}
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={searchSelect}
                title={'搜索'}
                description={'下拉框带搜索,默认搜索,通过label筛选。也可以通过fetchSuggestions参数自定义筛选,立即返回没有loading,延迟返回则会有loading状态。'}
            >
                <div className="paraui-select-demo-item">
                    <h3>单选</h3>
                    <Select
                        label="下拉框(搜索框在下拉里面)"
                        placeholder="请选择"
                        list={list}
                        value={valueRadio}
                        onChange={changeRadio}
                        search={true}
                    />
                    <Select
                        label="下拉框(搜索框在文本框里面)"
                        placeholder="请选择"
                        list={list}
                        value={valueRadio}
                        onChange={changeRadio}
                        search={true}
                        searchModel={"outside"}
                    />
                    <Select
                        label="下拉框(搜索框在下拉里面)(自定义)"
                        placeholder="请选择"
                        list={list1}
                        value={valueRadio}
                        onChange={changeRadio}
                        search={true}
                        fetchSuggestions={fetchSuggestions}
                    />
                </div>
                <div className="paraui-select-demo-item">
                    <h3>多选</h3>
                    <Select
                        label="下拉框(搜索框在下拉里面)"
                        placeholder="请选择"
                        list={list}
                        value={valueCheck}
                        onChange={changeCheck}
                        search={true}
                        multiple={true}
                    />
                    <Select
                        label="下拉框(搜索框在文本框里面,默认超出换行)"
                        placeholder="请选择"
                        list={list}
                        value={valueCheck}
                        onChange={changeCheck}
                        search={true}
                        searchModel={"outside"}
                        multiple={true}
                    />
                    <Select
                        label="下拉框(搜索框在下拉里面)(自定义)"
                        placeholder="请选择"
                        list={list}
                        value={valueCheck}
                        onChange={changeCheck}
                        search={true}
                        multiple={true}
                        fetchSuggestions={fetchSuggestions}
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={inputSelect}
                title={'回车输入'}
                description={'下拉框回车输入'}
            >
                <div className="paraui-select-demo-item">
                    <h3>单选</h3>
                    <Select
                        label="下拉框(回车输入)(超出不换行)"
                        placeholder="请选择"
                        list={list1}
                        value={valueRadio1}
                        onChange={changeRadio1}
                        search={true}
                        input={true}
                        searchModel={"outside"}
                    />
                    <Select
                        label="下拉框(回车输入)(超出换行)"
                        placeholder="请选择"
                        list={list1}
                        value={valueRadio1}
                        onChange={changeRadio1}
                        search={true}
                        input={true}
                        overLine={true}
                        searchModel={"inside"}
                    />
                </div>
                <div className="paraui-select-demo-item">
                    <h3>多选</h3>
                    <Select
                        label="下拉框(回车输入)(超出不换行)"
                        placeholder="请选择"
                        list={list1}
                        value={valueCheck1}
                        onChange={changeCheck1}
                        search={true}
                        multiple={true}
                        input={true}
                        searchModel={"inside"}
                    />
                    <Select
                        label="下拉框(回车输入)(超出换行)"
                        placeholder="请选择"
                        list={list1}
                        value={valueCheck1}
                        onChange={changeCheck1}
                        search={true}
                        multiple={true}
                        input={true}
                        searchModel={"outside"}
                    />
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelect;
