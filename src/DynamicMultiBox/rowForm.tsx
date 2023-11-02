/*
 * @Description: 每行form组件
 * @Author: luohq
 * @Date: 2022-11-07 15:36:43
 */
import React, {ReactNode} from 'react';
import {IConfig, IErrors, IValueList} from './interface';
import FormItem from './formItem';

export interface IRowForm {
    /** 指定每行key */
    rowKey?: string;
    /** 行数据*/
    valueList?: IValueList[];
    /**行错误数据 */
    rowError?: IErrors;
    /**行下标*/
    rowIndex?: number;
    /**列间图标*/
    icon?: ReactNode;
    /**组件配置*/
    config?: IConfig[];
    /**
     * @desc 回调
     * @param value 当前组件value值
     * @param name 当前组件name
     * */
    onFormItemChange?: (name: string, id: string, value: any) => void;

    /**其他*/
    [name: string]: any;
}

const RowForm = (props: IRowForm) => {
    const {rowKey = 'id', valueList = [], rowError, errors = [], onFormItemChange, config = [], rowIndex, icon} = props;

    /**
     * @desc 回调
     * @param id 表单所处行中的id
     * @param value 表单值
     * @param name 表单名
     * */
    const onChange = (id: string, value: any, name: string): void => {
        onFormItemChange && onFormItemChange(name, id, value);
    };

    const handStyle = (style: React.CSSProperties) => {
        const obj: React.CSSProperties = {
            ...style
        };
        if (!style?.width && !style?.flex) obj.flex = 1;
        return obj;
    };

    const renderFormItem = () => {
        const rowValue = valueList?.[rowIndex as number];
        const len = config?.length;
        return (
            <>
                {config?.length > 0 &&
                    config.map((data, index) => {
                        const {style, ...othersData} = data;
                        const formItemProps: IConfig =
                            data?.inputType !== 'Switch'
                                ? {
                                    rowIndex,
                                    id: rowValue[rowKey],
                                    value: rowValue?.[data.name || ''],
                                    error: !!rowError?.[data.name || ''],
                                    helperText: rowError?.[data.name || ''],
                                    ...othersData
                                }
                                : {
                                    rowIndex,
                                    id: rowValue[rowKey],
                                    checked: rowValue?.[data.name || ''],
                                    ...othersData
                                };
                        return (
                            <div
                                key={data.name}
                                className={`form-item ${data?.inputType === 'Switch' ? 'row-form-switch' : ''}`}
                                style={handStyle(style as React.CSSProperties)}
                            >
                                <FormItem
                                    valueList={valueList}
                                    errors={errors}
                                    formItemProps={formItemProps}
                                    onChange={(id, value) => onChange(id, value, data?.name || '')}
                                />
                                {index !== len - 1 && icon && <div className={'form-item-icon'}>{icon}</div>}
                            </div>
                        );
                    })}
            </>
        );
    };
    return <>{renderFormItem()}</>;
};

export default RowForm;
