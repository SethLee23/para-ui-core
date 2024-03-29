/*
 * @Description: 根据类型渲染单个表单
 * @Author: luohq
 * @Date: 2022-11-07 11:19:01
 */
import React, { ReactNode } from 'react';
import TextField, { TextFieldProps } from '../TextField';
import Select, { SelectProps } from '../Select';
import Switch, { SwitchProps } from '../Switch';
import InputNumber, { InputNumberProps } from '../InputNumber';
import InputLang, { InputLangProps } from '../InputLang';
import ComboSelect, { ComboSelectProps } from '../ComboSelect';
import DatePicker, { DatePickerProps } from '../DatePicker';
import { Dayjs } from 'dayjs';
import { IConfig, IErrors, IValueList } from './interface';
import AutoTips from '../AutoTips';
export type IFormItem = {
    /** 表单值集合*/
    valueList?: IValueList[];
    /** 错误集合*/
    errors?: IErrors[];
    /**回调 */
    onChange?: (id: string, value: any) => void;
    /** 渲染数据*/
    formItemProps?: IConfig;
};
const FormItem = (props: IFormItem) => {
    const { onChange, formItemProps, valueList = [], errors = [] } = props;
    const {
        name = '',
        inputType,
        customRender,
        rowIndex,
        id,
        list,
        isDisabled,
        isFixed,
        selected,
        text,
        otherProps,
        ...rest
    } = formItemProps || {};
    const disabled = typeof isDisabled === 'function' ? isDisabled(rowIndex, name, valueList) : isDisabled;
    const otherPropsCom = otherProps && otherProps(rowIndex, name, valueList);
    const getComponent = () => {
        switch (inputType) {
            case 'TextField':
                return getTextField();
            case 'Select':
                return getSelection();
            case 'InputNumber':
                return getInputNumber();
            case 'Switch':
                return getSwitch();
            case 'InputLang':
                return getInputLang();
            case 'ComboSelect':
                return getComboSelect();
            case 'DatePicker':
                return getDatePicker();
            case 'custom':
                return getCustomCompo();

            default:
                return null;
        }
    };
    /**
     * @description: 输入框回调
     * @param {any} value value值
     */
    const inputChange = (value: any) => {
        onChange && onChange(id, value);
    };

    /**
     * @description: 日期选择回调
     * @return {*}
     * @param {Dayjs} date 选择的日期moment类型
     * @param {string} dateString 选择的日期
     */
    const onDatePickerChange = (date: Dayjs | null, dateString: string) => {
        onChange && onChange(id, date ? date : dateString);
    };

    /**
     * @description: 返回输入框组件
     * @param {*} ReactNode
     */
    const getTextField = (): ReactNode => {
        const selectList = typeof list === 'function' ? list && list(rowIndex, id, name, valueList) : list || [];
        const mergedProps =  {...otherPropsCom}

        if (selectList.length > 0 && mergedProps.fetchSuggestions === undefined) {
            mergedProps.fetchSuggestions = (value: string, cb: Function) => {
                if (selectList.length > 0) {
                    cb(selectList.filter((item: any) => {
                        const label = item?.label || item?.value || item
                        if(typeof label === 'string') return label.toLowerCase().indexOf(value.toLowerCase()) > -1
                        return false
                    }))
                } else cb([])
            }
        }

        return (
            <TextField
                {...(rest as TextFieldProps)}
                required={false}
                label=""
                disabled={disabled}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => inputChange(e.target.value)}
                onSelect={(value) => {
                    inputChange(value?.value || value)
                }}
                {...mergedProps}
            />
        );
    };
    /**
     * @description: 返回下拉框组件
     * @return {*} ReactNode
     */
    const getSelection = (): ReactNode => {
        const selectList = typeof list === 'function' ? list && list(rowIndex, id, name, valueList) : list || [];
        return (
            <Select
                {...(rest as SelectProps)}
                list={selectList}
                required={false}
                label=""
                disabled={disabled}
                onChange={(value: string) => inputChange(value)}
                getPopupContainer={() => document.body}
                {...otherPropsCom}
            />
        );
    };
    /**
     * @description: 返回开关组件
     * @return {*}
     * @param {*} ReactNode
     */
    const getSwitch = (): ReactNode => {
        const switchText = typeof text === 'function' ? text(rowIndex, name, valueList) : text;
        return (
            <div className={'multi-value-switch'}>
                {switchText && (
                    <div className={'switch-text'}>
                        <AutoTips>{switchText}</AutoTips>
                    </div>
                )}
                <div className={'switch'}>
                    <Switch
                        {...(rest as SwitchProps)}
                        label={''}
                        labelPlacement={'start'}
                        onChange={(checked: boolean) => inputChange(checked)}
                        {...otherPropsCom}
                    />
                </div>
            </div>
        );
    };
    /**
     * @description: 返回数字输入框组件
     * @return {*}
     */
    const getInputNumber = (): ReactNode => {
        return (
            <InputNumber
                {...(rest as InputNumberProps)}
                required={false}
                label=""
                disabled={disabled}
                onChange={(value: string) => inputChange(value)}
                {...otherPropsCom}
            />
        );
    };
    /**
     * @description: 返回国际化输入框
     * @return {*}
     */
    const getInputLang = (): ReactNode => {
        return (
            <InputLang
                {...(rest as InputLangProps)}
                required={false}
                label=""
                onChange={(value: { [name: string]: string }) => inputChange(value)}
                {...otherPropsCom}
            />
        );
    };
    /**
     * @description: 返回日期选择框组件
     * @return {*}
     */
    const getDatePicker = (): ReactNode => {
        return (
            <DatePicker
                {...(rest as DatePickerProps)}
                required={false}
                label=""
                disabled={disabled}
                onChange={onDatePickerChange}
                getPopupContainer={() => document.body}
                {...otherPropsCom}
            />
        );
    };
    /**
     * @description: 返回组合选择器下拉框
     * @return {*}
     */
    const getComboSelect = (): ReactNode => {
        return (
            <ComboSelect
                {...(rest as ComboSelectProps)}
                required={false}
                label=""
                disabled={disabled}
                onChange={(options: any) => inputChange(options)}
                {...otherPropsCom}
            />
        );
    };

    /**
     * @description: 返回自定义组件
     * @return {*}
     */
    const getCustomCompo = (): ReactNode => {
        return <>{customRender && customRender(name, rowIndex, valueList, errors)}</>;
    };
    return <>{getComponent()}</>;
};
export default FormItem;
