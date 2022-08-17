/*
 * @Author: 闫韶峰
 * @Date: 2021-11-02 19:12:55
 * @LastEditTime: 2021-11-04 14:51:43
 * @LastEditors: Please set LastEditors
 * @Description: In User Settings Edit
 * @FilePath: \para-ui-core\src\Cascader\index.tsx
 */
import React, {useState, useCallback} from 'react';
import RcCascader from 'rc-cascader';
import Right from "@para-ui/icons/Right";
import Loading from "@para-ui/icons/Loading";
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {$prefixCls, $rcPrefixCls} from '../GlobalContext/constant';
import './style/index.scss';

/**
 * @description: 级联选择器
 * @param value{ string }: 选中的值
 * @param label: { string }: 选项
 * @param disabled: { Boolean }: 是否禁用
 * @param children: { Array }: 子选项
 * @param loading: { Boolean }: 是否加载中
 * @param isLeaf: { Boolean }: 是否叶子节点
 */
interface Option {
    label: string;
    value: string;
    disabled?: boolean;
    children?: Option[];
    loading?: boolean;
    isLeaf?: boolean;
}

/**
 * @param data{ Array }: 数据源
 * @param value{array}: 选中的值
 * @param onChange{ Function }: 选中的值改变时的回调
 * @param onDropdownVisibleChange{ Function }: 弹出层显示状态改变时的回调
 * @param changeOnSelect{ Boolean }: 是否在选中时发生改变
 * @param expandTrigger{ String }: 展开时触发的方式
 * @param expandIcon{ React.ReactNode }: 展开图标
 * @param loadingIcon{ React.ReactNode }: 加载图标
 * @param expandJoin{ String }: 展开时的连接符
 * @param fieldNames{ Object }: 字段名称
 * @param disabled{ Boolean }: 是否禁用
 * @param placeholder{ String }: 占位符
 * @param loadData{ Function }: 加载数据的方法
 * @param children{ React.ReactNode }: 子节点
 */
interface Props {
    data: Option[];
    expandTrigger?: 'click' | 'hover';
    value?: string[];
    onChange?: (value: string[], selectedOptions: Option[]) => void;
    onDropdownVisibleChange?: (visible: boolean) => void;
    changeOnSelect?: boolean;
    expandIcon?: React.ReactNode;
    expandJoin?: string;
    fieldNames?: object;
    disabled?: boolean;
    placeholder?: string;
    size?: 'small' | 'medium' | 'large';
    loadData?: (selectedOptions: Option[], setState?: React.Dispatch<React.SetStateAction<Option[]>>) => void;
    loadingIcon?: React.ReactNode;
    children?: React.ReactNode;
}

export const Cascader = (
    {
        data,
        expandTrigger = 'click',
        value = [],
        onChange,
        onDropdownVisibleChange,
        changeOnSelect = false,
        expandIcon = <Right />,
        expandJoin = ' , ',
        fieldNames = {label: 'label', value: 'value', children: 'children'},
        disabled = false,
        placeholder,
        loadData = async () => {
        },
        loadingIcon = <Loading />,
        children,
    }: Props
) => {
    const intl = useFormatMessage('Cascader', localeJson);
    const [option, setOption] = useState(data);
    const [inputValue, setValue] = useState(value);
    const [inputLabel, setLabel] = useState(valueToLabel(data, value, expandJoin));

    const onStateChange = useCallback((value: string[], selectedOptions: Array<Option>) => {
        setValue(value);
        setLabel(selectedOptions.map(o => o.label).join(expandJoin))
        onChange && onChange(value, selectedOptions);
    }, [])
    const loadingData = async (opt: Option[]) => {
        await loadData(opt)
        setOption([...data])
    }

    return <div className={$prefixCls + '-cascader'}>
        <RcCascader
            options={option}
            onChange={onStateChange as any}
            changeOnSelect={changeOnSelect}
            expandTrigger={expandTrigger}
            expandIcon={expandIcon}
            fieldNames={fieldNames}
            loadData={loadingData as any}
            loadingIcon={loadingIcon}
            onDropdownVisibleChange={onDropdownVisibleChange}
            value={inputValue}
            prefixCls={$rcPrefixCls + '-cascader'}
            dropdownClassName={$prefixCls + '-cascader'}
        >

            {children ? <button disabled={disabled}>{children}</button> :
                <input value={inputLabel} readOnly disabled={disabled}
                    placeholder={placeholder || intl({id: 'placeholder'})} />}
        </RcCascader>
    </div>
}

function valueToLabel(opt: Option[], value: string[], expandJoin: string) {
    let label: string[] = [];
    let count = 0;

    function find(data: Option[]): string[] {
        for (let i = 0; i < data.length; i++) {
            if (data[i].value === value[count]) {
                if (i === data.length - 1) {
                    label.push(data[i].label);
                } else {
                    count++;
                    label.push(data[i].label);
                    find(data[i].children as Option[]);
                }
            }
        }
        return label;
    }

    find(opt);
    return label.join(expandJoin);
}

export default Cascader;
