import React, { FunctionComponent, useState } from 'react';
import CodeBox from '../../components/codeBox';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import apiData, { apiDataProps, apiDataOperationButtons } from './api';
import { basicDynamicMultiBox, basicDynamicMultiBox2, basicDynamicMultiBox3, basicDynamicMultiBoxWithButtons } from './codeString';
import DynamicMultiBox from 'src/DynamicMultiBox';
import { IConfig, ICurrentItem, IErrors, IFilterParams, IValueList } from '../../../src/DynamicMultiBox/interface';
import { ArrowRight, Edit, ViewF, DownloadFile } from '@para-ui/icons';
import './index.scss';

const selectList = [
    { label: '编码', value: 'code' },
    { label: '备注', value: 'remark' },
    { label: '中文', value: 'chinese' },
    { label: '英文', value: 'english' },
    { label: '名字', value: 'username' },
    { label: '年龄', value: 'age' },
    { label: '电话', value: 'phone' },
    {
        label: '邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱',
        value: 'email'
    }
];

const configList: IConfig[] = [
    { name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList },
    { name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList },
    { name: 'test1', inputType: 'TextField', label: '测试1' },
    { name: 'test2', inputType: 'Select', label: '测试2', list: selectList },
    { name: 'test3', inputType: 'InputNumber', label: '测试3' }
];
const ParaDynamicMultiBox: FunctionComponent = () => {
    const [valueArr, setValueArr] = useState<IValueList[]>([
        { id: '1', iamProperty: 'code', tableProperty: 'code' },
        { id: '2', iamProperty: 'remark', tableProperty: 'remark' },
        { id: '3', iamProperty: 'chinese', tableProperty: 'chinese' },
        { id: '4', iamProperty: 'english', tableProperty: 'english' },
        { id: '5', iamProperty: 'username', tableProperty: 'username' },
        { id: '6', iamProperty: 'age', tableProperty: 'age' },
        { id: '7', iamProperty: 'phone', tableProperty: 'phone' },
        { id: '8', iamProperty: 'email', tableProperty: 'email' }
    ]);
    const [errors, setErrors] = useState<IErrors[]>([
        { id: '1', iamProperty: '', tableProperty: '' },
        { id: '2', iamProperty: '', tableProperty: '' },
        { id: '3', iamProperty: '', tableProperty: '' },
        { id: '4', iamProperty: '', tableProperty: '' },
        { id: '5', iamProperty: '', tableProperty: '' },
        { id: '6', iamProperty: '', tableProperty: '' },
        { id: '7', iamProperty: '', tableProperty: '' },
        { id: '8', iamProperty: '', tableProperty: '' }
    ]);
    const [config, setConfig] = useState<IConfig[]>([
        {
            name: 'iamProperty',
            inputType: 'Select',
            isFixed: true,
            label: 'IAM系统内属性',
            list: selectList,
            isDisabled: (rowIndex: number, name: string, valueList?: IValueList) => {
                let rowValue = valueList?.[rowIndex]?.[name];
                let values: string[] = ['code', 'remark', 'chinese', 'english'];

                return name === 'iamProperty' && values.includes(rowValue);
            },
            labelProps: {
                tooltip: '123'
            }
        },
        { name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList }
        /*{name: 'inputDemo', inputType: 'TextField', isFixed: true, label: '输入框'},
        {name: 'InputNumber', inputType: 'InputNumber', isFixed: true, label: 'InputNumber'},
        {name: 'Switch', inputType: 'Switch', isFixed: true, label: 'Switch'},
        {name: 'InputLang', inputType: 'InputLang', isFixed: true, label: 'InputLang'},
        {name: 'ComboSelect', inputType: 'ComboSelect', isFixed: true, label: 'ComboSelect'},
        {name: 'DatePicker', inputType: 'DatePicker', isFixed: true, label: 'DatePicker'},
        {
            name: 'custom', inputType: 'custom', isFixed: true, label: 'custom', customRender: () => {
                return '123'
            }
        },*/
    ]);

    const [checkedValue, setCheckedValue] = useState<string[]>([]);
    const onChange = (valueList: IValueList[], currentItem?: ICurrentItem) => {
        console.log(valueList, currentItem);
        setValueArr(valueList);
    };

    const onAdd = (valueList: IValueList[]) => {
        setValueArr([...valueList]);
    };

    const onDelete = (valueList: IValueList[]) => {
        setValueArr([...valueList]);
    };

    const onSort = (newValueList: IValueList[]) => {
        setValueArr(newValueList);
    };

    const onFilter = (data: IFilterParams) => {
        console.log(data);
        const { name, checkedVal = [], valueList = [], errors = [] } = data;
        setCheckedValue(checkedVal);
    };
    const [valueArr2, setValueArr2] = useState<IValueList[]>([
        { id: '1',iamProperty: 'code', tableProperty: 'code' },
        { id: '2',iamProperty: 'remark', tableProperty: 'remark' },
        { id: '3',iamProperty: 'chinese', tableProperty: 'chinese' },
        { id: '4',iamProperty: 'english', tableProperty: 'english' },
        { id: '5',iamProperty: 'username', tableProperty: 'username' },
        { id: '6',iamProperty: 'age', tableProperty: 'age' },
        { id: '7',iamProperty: 'phone', tableProperty: 'phone' },
        { id: '8',iamProperty: 'email', tableProperty: 'email' },
    ]);

    const [config2, setConfig2] = useState<IConfig[]>([
        {
            name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
            isDisabled: (rowIndex: number, name: string, valueList?: IValueList) => {
                let rowValue = valueList?.[rowIndex]?.[name];
                let values: string[] = ['code', 'remark', 'chinese', 'english']
                return name === 'iamProperty' && values.includes(rowValue);
            },
            labelProps: {
                tooltip: '123'
            }
        },
        {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
    ]);
    
    const onChange2 = (valueList: IValueList[]) => {
        setValueArr2(valueList)
    }

    const onAdd2 = (valueList: IValueList[]) => {
        setValueArr2(valueList)
    }

    const onDelete2 = (valueList: IValueList[]) => {
        setValueArr2(valueList)
    }

    return (
        <div className={'dynamic-multi-box'}>
            <Title name={'动态多值框'}>代码演示</Title>
            <CodeBox
                components={{ DynamicMultiBox, useState, ArrowRight }}
                code={basicDynamicMultiBox}
                title={'基本用法'}
                description={'新增，删除，自定义禁用表单，隐藏/显示删除按钮，自定义列之间icon'}
            >
                <div style={{ width: '100%' }}>
                    <DynamicMultiBox
                        config={config}
                        valueList={valueArr}
                        onChange={onChange}
                        onAdd={onAdd}
                        onDelete={onDelete}
                        errors={errors}
                        icon={
                            <div className={'arrow-right'}>
                                <ArrowRight />
                            </div>
                        }
                        isSort={true}
                        checkedValue={[]}
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={basicDynamicMultiBoxWithButtons}
                title={'自定义操作按钮'}
                description={'自定义操作按钮，支持在不同位置插入自定义图标，并添加点击事件和提示信息'}
                components={{
                    DynamicMultiBox,
                    useState,
                    Edit,
                    ViewF, 
                    DownloadFile
                }}
            >
                <div style={{ width: '100%' }}>
                    <DynamicMultiBox
                        config={config2}
                        valueList={valueArr2}
                        onChange={onChange2}
                        onAdd={onAdd2}
                        onDelete={onDelete2}
                        isSort={true}
                        deleteDisable={['1']}
                        operationButtons={[
                            {
                                key: 'edit',
                                icon: <Edit />,
                                onClick: (rowIndex, item, valueList) => {
                                    console.log('编辑第' + (rowIndex + 1) + '行');
                                },
                                tooltip: {
                                    title: '编辑'
                                },
                                order: 0
                            },
                            {
                                key: 'view',
                                icon: <ViewF />,
                                onClick: (rowIndex, item, valueList) => {
                                    console.log('查看第' + (rowIndex + 1) + '行');
                                },
                                order: 1
                            },
                            {
                                key: 'download',
                                icon: <DownloadFile />,
                                onClick: (rowIndex, item, valueList) => {
                                    console.log('下载第' + (rowIndex + 1) + '行');
                                },
                                disabled: (rowIndex) => rowIndex === 0,
                                tooltip: {
                                    title: '下载'
                                },
                                order: 2
                            }
                        ]}
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={basicDynamicMultiBox3}
                title={'禁用'}
                description={'禁用提示'}
                components={{
                    DynamicMultiBox,
                    useState,
                    ArrowRight
                }}
            ></CodeBox>
            <CodeBox
                code={basicDynamicMultiBox2}
                title={'其他功能用法'}
                description={'拖拽排序，筛选组件'}
                components={{
                    DynamicMultiBox,
                    useState,
                    ArrowRight
                }}
            >
                <div style={{ width: '100%' }}>
                    <DynamicMultiBox
                        config={configList}
                        valueList={valueArr}
                        onChange={onChange}
                        onAdd={onAdd}
                        onDelete={onDelete}
                        errors={errors}
                        isSort={true}
                        isFilter={true}
                        onSort={onSort}
                        onFilter={onFilter}
                        checkedValue={checkedValue}
                        deleteDisable={['1']}
                    />
                </div>
            </CodeBox>
            <APITable data={apiData} />
            <APITable
                data={apiDataProps}
                subTitle={'IConfig'}
            />
            <APITable
                data={apiDataOperationButtons}
                subTitle={'IOperationButton'}
            />
        </div>
    );
};

export default ParaDynamicMultiBox;
