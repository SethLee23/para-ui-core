import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import SelectInput from 'src/SelectInput';
import {$prefixCls} from 'src/GlobalContext/constant';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSelectInput, inputSelectInput} from './codeString';
import apiData from './api';
import './index.scss';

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
    const [valueCheck1, setValueCheck1] = useState<any>([]);
    const [valueRadio1, setValueRadio1] = useState<any>('');

    const changeRadio1 = (val: any, e: any) => {
        setValueRadio1(val);
    }

    const changeCheck1 = (val: any, e: any) => {
        setValueCheck1(val);
    }

    return (
        <div className={`paraui-select-input-demo ${$prefixCls}-form`}>
            <Title name={'下拉输入'}>代码演示</Title>
            <CodeBox
                components={{
                    SelectInput,useState
                }}
                code={inputSelectInput}
                title={'输入框回车输入'}
                description={<div>
                    <p>showSelect=false, 变成输入框模式</p>
                </div>}
            >
                <div className="paraui-select-input-demo-item">
                    <h3>单选</h3>
                    <SelectInput
                        label="下拉输入"
                        placeholder="请选择"
                        value={valueRadio1}
                        onChange={changeRadio1}
                        showSelect={false}
                    />
                </div>
                <div className="paraui-select-input-demo-item">
                    <h3>多选</h3>
                    <SelectInput
                        label="下拉输入"
                        placeholder="请选择"
                        value={valueCheck1}
                        onChange={changeCheck1}
                        multiple={true}
                        showSelect={false}
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={basicSelectInput}
                title={'多种模式'}
                components={{
                    SelectInput,useState
                }}
                description={<div>
                    <p>多选模式下, overLine参数无效, 会自动根据searchModel参数来控制是否超出换行</p>
                    <p>注意: 其他禁用,必填,错误等模式,都与下拉框一致, 可参数Select组件用户</p>
                </div>}
            >
                <div className="paraui-select-input-demo-item">
                    <h3>单选</h3>
                    <SelectInput
                        label="下拉输入(超出不换行)(输入框在里)"
                        placeholder="请选择"
                        list={list1}
                        value={valueRadio1}
                        onChange={changeRadio1}
                        overLine={false}
                        searchModel={"outside"}
                    />
                    <SelectInput
                        label="下拉输入(超出换行)(输入框在里)"
                        placeholder="请选择"
                        list={list1}
                        value={valueRadio1}
                        onChange={changeRadio1}
                        overLine={true}
                        searchModel={"outside"}
                    />
                    <SelectInput
                        label="下拉输入(超出不换行)(输入框在外)"
                        placeholder="请选择"
                        list={list1}
                        value={valueRadio1}
                        onChange={changeRadio1}
                        overLine={false}
                        searchModel={"inside"}
                    />
                    <SelectInput
                        label="下拉输入(超出换行)(输入框在外)"
                        placeholder="请选择"
                        list={list1}
                        value={valueRadio1}
                        onChange={changeRadio1}
                        overLine={true}
                        searchModel={"inside"}
                    />
                </div>
                <div className="paraui-select-input-demo-item">
                    <h3>多选</h3>
                    <SelectInput
                        label="下拉输入(超出不换行)(输入框在里)(无效的overLine参数)"
                        placeholder="请选择"
                        list={list1}
                        value={valueCheck1}
                        onChange={changeCheck1}
                        multiple={true}
                        overLine={false}
                        searchModel={"outside"}
                    />
                    <SelectInput
                        label="下拉输入(超出换行)(输入框在里)"
                        placeholder="请选择"
                        list={list1}
                        value={valueCheck1}
                        onChange={changeCheck1}
                        multiple={true}
                        overLine={true}
                        searchModel={"outside"}
                    />
                    <SelectInput
                        label="下拉输入(超出不换行)(输入框在外)"
                        placeholder="请选择"
                        list={list1}
                        value={valueCheck1}
                        onChange={changeCheck1}
                        multiple={true}
                        overLine={false}
                        searchModel={"inside"}
                    />
                    <SelectInput
                        label="下拉输入(超出换行)(输入框在外)"
                        placeholder="请选择"
                        list={list1}
                        value={valueCheck1}
                        onChange={changeCheck1}
                        multiple={true}
                        overLine={true}
                        searchModel={"inside"}
                    />
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSelect;
