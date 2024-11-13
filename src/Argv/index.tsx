import React, { useEffect, useState, useMemo, useRef } from 'react';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import { debounce } from '@paraview/lib';
import localeJson from './lang';
import BatchEdit from './batchEdit';
import DataGenerator, {
    checkGeneratorData,
    formatDataToGenerator,
    formatGeneratorToData,
    IDataGeneratorValue
} from './dataGenerator';
import Label, { LabelProps } from '../Label';
import TextField from '../TextField';
import Delete from '@para-ui/icons/Delete';
import PlusCircleF from '@para-ui/icons/PlusCircleF';
import { IObject } from '../Utils/type';
import { isObject } from '../Utils';

import './index.scss';

export interface IArgvItem {
    key: string;
    data: IDataGeneratorValue;
}

export interface ArgvProps {
    /** 样式 */
    style?: React.CSSProperties;
    /** 类名 */
    className?: string;
    /** 禁用 */
    disabled?: boolean;
    /** 默认值 不受控 */
    defaultValue?: IObject;
    /** label */
    label?: LabelProps['label'];
    /** 改变值 */
    onChange?: (val: IObject) => void;
    /** 格式化的列表 */
    list?: IArgvItem[];
    /** 改变值 */
    onListChange?: (val: IArgvItem[]) => void;
    /** label属性 */
    labelProps?: LabelProps;
    /** 错误 */
    errors?: Record<string, string>[];
}

const Argv = (props: ArgvProps) => {
    const { style, className, defaultValue, disabled, label, labelProps, errors, onChange, list, onListChange } = props;

    const intl = useFormatMessage('Argv', localeJson);
    const [data, setData] = useState<IArgvItem[]>([]);

    /** 默认值 */
    const defaultListItem: IArgvItem = {
        key: '',
        data: {
            dataType: 'string',
            data: ''
        }
    };

    useEffect(() => {
        // 判断data是否为对象
        if (!defaultValue || !isObject(defaultValue)) {
            setData([]);
            return;
        }
        setData(formatObjectToData(defaultValue));
    }, [defaultValue]);

    useEffect(() => {
        if (list !== undefined) setData(list);
    }, [list]);

    /**
     * @desc 搜索 - 防抖
     */
    const onChangeThrottle = useMemo(
        () =>
            debounce(async (val: IArgvItem[]) => {
                const obj = formatDataToObject(val);
                onChange && onChange(obj);
            }, 200),
        []
    );

    const onDataChange = (val: IArgvItem[]) => {
        setData(val);
        onListChange && onListChange(val);
        onChangeThrottle(val);
    };

    /**
     * @desc 新增
     */
    const add = () => {
        if (disabled) return;
        data.push({ ...defaultListItem });
        // if (value === undefined) setData([...data]);
        onDataChange([...data]);
    };
    /**
     * @desc 删除
     */
    const del = (index: number) => {
        if (disabled) return;
        data.splice(index, 1);
        // if (value === undefined) setData([...data]);
        onDataChange([...data]);
        // const errorArr = [...errors];
        // errorArr.splice(index, 1);
        // onErrors && onErrors(errorArr);
    };

    /**
     * @desc 值回调
     */
    const onValueChange = <K extends keyof IArgvItem>(val: IArgvItem[K], index: number, key: K) => {
        if (!data[index]) data[index] = { ...defaultListItem };
        data[index] = { ...data[index], [key]: val };
        // if (value === undefined) setData([...data]);
        onDataChange([...data]);
    };

    /**
     * @desc 组件头部
     */
    const headerMemo = useMemo(() => {
        return (
            <div className="argv-label">
                <Label
                    label={label || intl('environmentVariable')}
                    {...labelProps}
                />
            </div>
        );
    }, [label, labelProps]);

    const listMemo = useMemo(() => {
        const arr = data.map((item, index) => {
            const errItem = errors?.[index] ?? {};
            const errKey = errItem?.key || '';
            const errValue = errItem?.value || '';
            return (
                <div key={index}>
                    <div
                        className="argv-item"
                        key={index}
                    >
                        <div className="argv-key">
                            <TextField
                                value={item?.key || ''}
                                placeholder={intl('pleaseEnterKey')}
                                onChange={e => onValueChange(e.target.value, index, 'key')}
                                disabled={disabled}
                                error={!!errKey}
                                helperText={errKey}
                            />
                        </div>
                        <div className="middle-icon">:</div>
                        <div className="argv-value">
                            <DataGenerator
                                value={item?.data}
                                onChange={value => onValueChange(value, index, 'data')}
                                disabled={disabled}
                                error={!!errValue}
                                helperText={errValue}
                                placeholderTextField={intl('pleaseEnterValue')}
                            />
                        </div>
                        <div className={`argv-btn-del ${disabled ? 'disabled' : ''}`}>
                            <Delete onClick={() => del(index)} />
                        </div>
                    </div>
                </div>
            );
        });
        return arr;
    }, [data, onValueChange, del]);

    const dataToJson = () => {
        if (!Array.isArray(data)) return '';
        const arr = data.map(item => {
            const value = formatGeneratorToData(item.data);
            return {
                key: item.key || '',
                value: value
            };
        });
        try {
            return JSON.stringify(arr, null, 4);
        } catch (error) {
            return '';
        }
    };

    const jsonToData = (value: string): IArgvItem[] => {
        let jsonData: IObject[] = [];
        try {
            jsonData = JSON.parse(value);
        } catch (error) {
            return [];
        }
        if (!Array.isArray(jsonData)) return [];
        const arr = jsonData.map(item => {
            const value = formatDataToGenerator(item?.value);
            return {
                key: item.key,
                data: value
            };
        });
        return arr;
    };

    return (
        <div
            className={clsx(`${$prefixCls}-argv`, className, {})}
            style={style}
        >
            <div className="btn-batch-edit">
                <BatchEdit
                    sourceData={data}
                    dataToJson={dataToJson}
                    jsonToData={jsonToData}
                    onFinish={val => {
                        // if (value === undefined) setData([...val] as IArgvItem[]);
                        console.log(val, 'BatchEdit===>');
                        onDataChange([...val] as IArgvItem[]);
                    }}
                />
            </div>
            {headerMemo}
            <div className="argv-list">{listMemo}</div>
            <div
                className={`argv-btn-add ${disabled ? 'disabled' : ''}`}
                onClick={add}
            >
                <PlusCircleF />
                <span>{intl('add')}</span>
            </div>
        </div>
    );
};

export default Argv;

export const formatObjectToData = (data: IObject): IArgvItem[] => {
    // 判断data是否为对象
    if (!isObject(data)) return [];
    // 格式化数据
    const argvKeys = Object.keys(data);
    const arr: IArgvItem[] = [];
    argvKeys.forEach(key => {
        const value = formatDataToGenerator(data?.[key]);
        arr.push({
            key: key,
            data: value
        });
    });
    return arr;
};

export const formatDataToObject = (data: IArgvItem[]) => {
    const obj: IObject = {};
    data.forEach(item => {
        if (item.key) {
            const value = formatGeneratorToData(item.data);
            obj[item.key] = value;
        }
    });
    return obj;
};
// 校验每一项数据格式是否正确
export const checkArgvData = (data: IArgvItem[], intl: Function): Record<string, any> => {
    const arr: Record<string, string>[] = [];
    let isErr = false;
    data.forEach((item, index) => {
        const { key, data } = item;
        const isKeyErr = !key;
        const isValueErr = !checkGeneratorData(data);
        if (isKeyErr || isValueErr) {
            isErr = true;
            arr[index] = {
                key: isKeyErr ? intl('required') : '',
                value: isValueErr ? intl('formatError') : ''
            };
        }
    });
    return {
        error: isErr,
        detail: arr
    };
};
