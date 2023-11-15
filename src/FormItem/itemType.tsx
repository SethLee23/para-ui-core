import React, { FC } from 'react';
import ParaInput from '../TextField';
import FormRadioGroup from './compoments/formRadioGroup';
import FormSelect from './compoments/formSelect';
import FormCheckboxGroup from './compoments/formCheckboxGroup';
import validate from './validateFunction';
import Switch from '../Switch';
import FormFile from './compoments/formFile';
import { formInputType, FormItemProps } from './index';
import InputNumber from '../InputNumber';
import ComboSelect from '../ComboSelect';
import DefaultCompoments from './compoments/defaultCompoments';
import useFormatMessage from "../GlobalContext/useFormatMessage";
import localeJson from "./lang";

export interface ItemTypeProps extends FormItemProps {
    /**
     * 输入框类型
     */
    itemType?: formInputType;
    /**
     * 状态
     */
    error?: boolean;
    /**
     * 设置错误提示
     */
    setError?: Function;
    /**
     * 输入框提示
     */
    placeholder?: string;
    /**
     * 输入框其他配置
     */
    inputProps?: {
        [name: string]: any;
    };
    /**
     * 设置值的方法
     */
    setValue?: Function;
    /**
     * 回填数据
     */
    backData: { [name: string]: any };

    [name: string]: any;
}

/**
 * form 表单操作项 类型
 */
const ItemType: FC<ItemTypeProps> = (props) => {
    const { itemType, error, placeholder, label, inputProps, name, rules, setValue, setError, backData, disabled, change, isComponents } = props;
    const intl = useFormatMessage('FormItem', localeJson);
    const tipsStr = placeholder || `${label}`;
    /**
     * 报错信息
     * @type {boolean}
     */
    const [errorStatus, setErrorStatus] = React.useState<boolean>(!!error);
    /**
     * 校验方法
     */
    const validateFunction = (val: any) => {
        setValue && setValue(name, 'value', val);
        change && change(val);
        // 没有校验规则直接退出
        if (!rules) return;
        const item = { ...props, setErrorMsg, setAndValidateValue }
        const errorMessage = validate(item, val,intl) || '';
        setErrorMsg(errorMessage);
    };
    /**
     * 存储和校验数据
     */
    const setAndValidateValue = validateFunction;
    /**
     * 合并设置Error状态方法
     */
    const setErrorMsg = React.useCallback(
        msg => {
            setError && setError(msg);
            setErrorStatus(!!msg);
            setValue && setValue(name, 'message', msg);
        },
        [name, setError, setValue]
    );
    /**
     * 传出最后的 item 对象
     */
    React.useEffect(() => {
        const item = { ...props, setErrorMsg, setAndValidateValue };
        setValue && setValue(name, 'item', item);
    }, [name, props, setErrorMsg, setValue]);
    /**
     * 判断显示那个
     */
    const selectType = () => {
        if (
            !isComponent &&
            itemType &&
            typeof itemType !== 'string' &&
            (!(itemType as any).name || (itemType as any).name === 'InputType')
        ) {
            const item = { ...props, setErrorMsg, setAndValidateValue };
            return (itemType as any)(item);
        }
        switch (itemType) {
            case 'file':
                return (
                    <FormFile
                        {...props}
                        defaultValue={backData[name]}
                        disabled={disabled}
                        onChange={(value: any) => {
                            validateFunction(value);
                        }}
                    />
                );
            case 'switch':
                if (backData[name] === undefined) setValue && setValue(name, 'initValue', !!backData[name]);
                return (
                    <Switch
                        defaultChecked={!!backData[name]}
                        onChange={(checked: boolean) => {
                            validateFunction(checked);
                        }}
                        {...{ ...inputProps, disabled: disabled }}
                    />
                );
            case 'checkGroup':
                return (
                    <FormCheckboxGroup
                        error={errorStatus}
                        defaultValue={backData[name]}
                        change={(value: any) => {
                            validateFunction(value);
                        }}
                        list={props.list}
                        {...{ ...inputProps, disabled: disabled }}
                    />
                );
            case 'select':
                return (
                    <FormSelect
                        placeholder={tipsStr}
                        defaultValue={backData[name]}
                        error={errorStatus}
                        change={(value: any) => {
                            validateFunction(value);
                        }}
                        list={props.list}
                        {...{ disabled: disabled, ...inputProps }}
                    />
                );
            case 'radioGroup':
                return (
                    <FormRadioGroup
                        error={errorStatus}
                        defaultValue={backData[name]}
                        change={(value: any) => {
                            validateFunction(value);
                        }}
                        list={props.list}
                        {...{ disabled: disabled, ...inputProps }}
                    />
                );
            case 'textarea':
                return (
                    <ParaInput
                        error={errorStatus}
                        placeholder={tipsStr}
                        defaultValue={backData[name] || ''}
                        disabled={disabled}
                        multiline={true}
                        rows={3}
                        name={name}
                        hideErrorDom={null}
                        onChange={(e: any) => {
                            validateFunction(e.target.value);
                        }}
                        {...inputProps}
                    />
                );
            case 'number':
                return (
                    <InputNumber
                        error={errorStatus}
                        placeholder={tipsStr}
                        defaultValue={backData[name]}
                        disabled={disabled}
                        name={name}
                        hideErrorDom={null}
                        onChange={(val: number | null) => {
                            validateFunction(val);
                        }}
                        {...inputProps}
                    />
                );
            case 'comboSelect':
                return (
                    <ComboSelect
                        error={errorStatus}
                        placeholder={tipsStr}
                        defaultValue={backData[name]}
                        disabled={disabled}
                        onChange={options => {
                            validateFunction(options);
                        }}
                        {...inputProps}
                    />
                );
            default:
                if (itemType && typeof itemType !== 'string') {
                    return (
                        <DefaultCompoments
                            moudle={itemType}
                            error={errorStatus}
                            placeholder={tipsStr}
                            defaultValue={backData[name]}
                            disabled={disabled}
                            onChange={(val: any) => {
                                validateFunction(val);
                            }}
                            inputProps={inputProps}
                        />
                    );
                }
                return (
                    <ParaInput
                        defaultValue={backData[name] || ''}
                        autocomplete="off"
                        error={errorStatus}
                        placeholder={tipsStr}
                        onChange={(e: any) => {
                            validateFunction(e.target.value);
                        }}
                        name={name}
                        hideErrorDom={null}
                        disabled={disabled}
                        {...inputProps}
                    />
                );
        }
    };
    return selectType();
};

export default ItemType;
