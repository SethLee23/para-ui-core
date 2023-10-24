import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Checkbox from 'src/Checkbox';
import CheckboxGroup, {CheckboxListProps} from 'src/CheckboxGroup';
import {$prefixCls} from "../../../src/GlobalContext/constant";
import ButtonGroup from 'src/ButtonGroup';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicCheckbox, basicCheckboxGroup} from './codeString';
import apiData, {apiDataGroup} from './api';
import './index.scss';

const list: CheckboxListProps[] = [
    {
        label: '选项1',
        name: '1'
    },
    {
        label: '选项2',
        name: '2'
    },
    {
        label: '选项3',
        name: '3'
    }
];

const list1: CheckboxListProps[][] = [
    [
        {
            label: '选项1',
            name: '1',
        },
        {
            label: '选项2',
            name: '2'
        },
        {
            label: '选项3',
            name: '3'
        }
    ],
    [
        {
            label: '选项11',
            name: '11',
        },
        {
            label: '选项21',
            name: '21'
        },
        {
            label: '选项31',
            name: '31'
        }
    ]
];

const ParaCheckbox: FunctionComponent = () => {
    const [value, setValue] = useState<any[]>(['1']);
    const [size, setSize] = useState<any>('large');

    const clickBtnSize = (item: any) => {
        setSize(item.value)
    }
    const onChange = (val: any) => {
        setValue(val);
    }

    return (
        <div className={`paraui-checkbox-demo ${$prefixCls}-form`}>
            <Title name={'复选框'}>代码演示</Title>
            <CodeBox
                components={{Checkbox,CheckboxGroup,ButtonGroup,useState}}
                code={basicCheckbox}
                title={'基本'}
                description={'最简单的用法。'}
            >
                <Checkbox
                    label="默认"
                />
                <Checkbox
                    label="选中"
                    checked={true}
                />
                <Checkbox
                    label="半选"
                    indeterminate={true}
                />
                <br />
                <br />
                <Checkbox
                    label="默认"
                    disabled={true}
                    disabledTooltip={{title: '禁用提示'}}
                />
                <Checkbox
                    label="选中"
                    checked={true}
                    disabled={true}
                    disabledTooltip={{title: '禁用提示'}}
                />
                <Checkbox
                    label="半选"
                    indeterminate={true}
                    disabled={true}
                    disabledTooltip={{title: '禁用提示'}}
                />
                <br />
                <br />
                <Checkbox
                    label="默认"
                    labelTooltip={{tooltip: '帮组提示'}}
                />
                <Checkbox
                    label="选中"
                    checked={true}
                    labelTooltip={{tooltip: '帮组提示'}}
                />
                <Checkbox
                    label="半选"
                    indeterminate={true}
                    labelTooltip={{tooltip: '帮组提示'}}
                />
                <br />
                <br />
                <Checkbox
                    label="默认"
                    disabled={true}
                    labelTooltip={{tooltip: '帮组提示'}}
                />
                <Checkbox
                    label="选中"
                    checked={true}
                    disabled={true}
                    labelTooltip={{tooltip: '帮组提示'}}
                />
                <Checkbox
                    label="半选"
                    indeterminate={true}
                    disabled={true}
                    labelTooltip={{tooltip: '帮组提示'}}
                />
                <br />
                <br />
                <Checkbox
                    label="默认"
                    labelTooltip={{tooltip: '帮组提示', tooltipType: 'line'}}
                />
                <Checkbox
                    label="选中"
                    checked={true}
                    labelTooltip={{tooltip: '帮组提示', tooltipType: 'line'}}
                />
                <Checkbox
                    label="半选"
                    indeterminate={true}
                    labelTooltip={{tooltip: '帮组提示', tooltipType: 'line'}}
                />
                <br />
                <br />
                <Checkbox
                    label="默认"
                    disabled={true}
                    labelTooltip={{tooltip: '帮组提示', tooltipType: 'line'}}
                />
                <Checkbox
                    label="选中"
                    checked={true}
                    disabled={true}
                    labelTooltip={{tooltip: '帮组提示', tooltipType: 'line'}}
                />
                <Checkbox
                    label="半选"
                    indeterminate={true}
                    disabled={true}
                    labelTooltip={{tooltip: '帮组提示', tooltipType: 'line'}}
                />
                <br />
                <br />
                <Checkbox
                    label="默认默认默认默认默认"
                    style={{width: '100px'}}
                />
                <Checkbox
                    label="默认"
                />
            </CodeBox>
            <CodeBox
                code={basicCheckboxGroup}
                components={{Checkbox,CheckboxGroup,ButtonGroup,useState}}
                title={'复选框组'}
                description={'复选框组。'}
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
                <CheckboxGroup
                    label={'复选框组'}
                    list={list}
                    onChange={onChange}
                    value={value}
                    size={size}
                />
                <CheckboxGroup
                    required={true}
                    label={'复选框组'}
                    list={list}
                    onChange={onChange}
                    value={value}
                    size={size}
                />
                <CheckboxGroup
                    label={'复选框组'}
                    error={true}
                    helperText={'请选择'}
                    list={list}
                    onChange={onChange}
                    value={value}
                    size={size}
                />
                <CheckboxGroup
                    label={'复选框组'}
                    row={false}
                    list={list}
                    onChange={onChange}
                    value={value}
                    size={size}
                />
                <CheckboxGroup
                    label={'复选框组'}
                    list={list}
                    onChange={onChange}
                    value={value}
                    size={size}
                    labelTooltip={{tooltip: '帮组提示'}}
                />
                <CheckboxGroup
                    label={'复选框组'}
                    list={list}
                    onChange={onChange}
                    value={value}
                    size={size}
                    labelTooltip={{tooltip: '帮组提示', tooltipType: 'line'}}
                />
                <CheckboxGroup
                    label={'复选框组'}
                    list={list1}
                    itemWidth={'100px'}
                    onChange={onChange}
                    value={value}
                    size={size}
                />
            </CodeBox>
            <APITable data={apiData} subTitle={'CheckboxProps'} />
            <APITable data={apiDataGroup} subTitle={'CheckboxGroup'} showApi={false} />
        </div>
    );
};

export default ParaCheckbox;
