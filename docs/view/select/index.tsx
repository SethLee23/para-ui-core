import React, {FunctionComponent, useEffect, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Select from 'src/Select';
import {$prefixCls} from 'src/GlobalContext/constant';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSelect, searchSelect} from './codeString';
import apiData from './api';
import ButtonGroup from "../../../src/ButtonGroup";
import './index.scss';

const list: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: '选项2',
        value: 2
    },
    {
        label: <div>casd234gg___gg</div>,
        value: 'casd234gg___gg'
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
        label: '选项2',
        value: 2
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
    const [size, setSize] = useState<any>('large');
    const [allowClear, setAllowClear] = useState<boolean>(false);
    const [constData] = useState<any>({});

    useEffect(() => {
        return () => {
            clearTimeout(constData.timer);
        }
    }, [])

    const clickBtnClean = (item: any) => {
        setAllowClear(item.value === 'true' ? true : false);
    }

    const clickBtnSize = (item: any) => {
        setSize(item.value)
    }

    const changeRadio = (val: any, e: any) => {
        setValueRadio(val);
    }

    const changeCheck = (val: any, e: any) => {
        setValueCheck(val);
    }

    const fetchSuggestions = (val: string, cb: Function) => {
        clearTimeout(constData.timer);
        const data: any[] = [];
        for (let i = 0, l = list1.length; i < l; i++) {
            const item = list1[i];
            if ((item.value.toString()).indexOf(val) !== -1) data.push(item);
        }
        constData.timer = setTimeout(() => {
            cb(data);
        }, 1000)
    }

    return (
        <div className={`paraui-select-demo ${$prefixCls}-form`}>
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
                            /*{
                                text: '中(medium)',
                                value: 'medium'
                            },*/
                            {
                                text: '大(large)',
                                value: 'large'
                            },
                        ]}
                    />
                </div>
                <div style={{marginBottom: '20px'}}>
                    <ButtonGroup
                        mode={'text'}
                        onClick={clickBtnClean}
                        data={[
                            {
                                text: '清空',
                                value: 'true'
                            },
                            {
                                text: '无清空',
                                value: 'false'
                            }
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
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(超出换行)'}
                        placeholder={'请选择'}
                        list={list}
                        overLine={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(必填)'}
                        placeholder={'请选择'}
                        list={list}
                        required={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(禁用)'}
                        placeholder={'请选择'}
                        list={list}
                        disabled={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(禁用)'}
                        placeholder={'请选择'}
                        list={list}
                        value={'选项3-1'}
                        disabled={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(错误)'}
                        placeholder={'请选择'}
                        list={list}
                        error={true}
                        helperText={'请选择'}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框'}
                        placeholder={'请选择'}
                        list={list}
                        size={size}
                        labelTooltip={{
                            tooltip: '帮助提示'
                        }}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框'}
                        placeholder={'请选择'}
                        list={list}
                        size={size}
                        labelTooltip={{
                            tooltip: '帮助提示',
                            tooltipType: 'line'
                        }}
                        allowClear={allowClear}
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
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(超出换行)'}
                        placeholder={'请选择'}
                        list={list}
                        overLine={true}
                        multiple={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(必填)'}
                        placeholder={'请选择'}
                        list={list}
                        required={true}
                        multiple={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(禁用)'}
                        placeholder={'请选择'}
                        list={list}
                        disabled={true}
                        multiple={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(禁用)'}
                        placeholder={'请选择'}
                        list={list}
                        value={['选项三3-1']}
                        disabled={true}
                        multiple={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框(错误)'}
                        placeholder={'请选择'}
                        list={list}
                        error={true}
                        helperText={'请选择'}
                        multiple={true}
                        size={size}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框'}
                        placeholder={'请选择'}
                        list={list}
                        multiple={true}
                        size={size}
                        labelTooltip={{
                            tooltip: '帮助提示'
                        }}
                        allowClear={allowClear}
                    />
                    <Select
                        label={'下拉框'}
                        placeholder={'请选择'}
                        list={list}
                        multiple={true}
                        size={size}
                        labelTooltip={{
                            tooltip: '帮助提示',
                            tooltipType: 'line'
                        }}
                        allowClear={allowClear}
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
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelect;
