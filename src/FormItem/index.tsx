import React, { FC, ReactElement, ReactNode } from 'react';
import ItemType, { ItemTypeProps } from './itemType';
import ErrorTips from './errorTips';
import clsx from 'clsx';
import { validateFunctionType } from './validateFunction';
import Label, { LabelProps } from '../Label';
import { HelperTextProps } from '../HelperText';
import { $prefixCls } from '../GlobalContext/constant';

import './index.scss';

export type formInputType =
    | 'checkGroup'
    | 'select'
    | 'radioGroup'
    | 'textarea'
    | 'default'
    | 'switch'
    | 'number'
    | 'file'
    | 'comboSelect'
    | ReactNode
    | string
    | FC<ItemTypeProps>;

const formInputTypeJson: Record<string, true> = {
    checkGroup: true,
    select: true,
    radioGroup: true,
    textarea: true,
    default: true,
    switch: true,
    number: true,
    file: true,
    comboSelect: true
};

/**
 * 表单操作项的其他配置
 */
interface inputProps {
    [name: string]: any;
}

/**
 * 校验规则
 * 一条校验规则对应一个错误提示
 */
export interface ruleType {
    /**
     * 校验方法
     * @return {boolean | string}, 子定义校验方法时 返回 false 或 字符串 均为校验失败 true为校验通过
     */
    validate?: {
        required?: boolean | validateFunctionType;
        maxlength?: number | validateFunctionType;
        minLength?: number | validateFunctionType;
        pattern?: RegExp | validateFunctionType;
        disOnlySpace?: boolean | validateFunctionType;
        [name: string]: validateFunctionType | boolean | number | RegExp | undefined;
    };
    message?: { [name: string]: string };
}

/**
 * form 表单组件属性
 * @typedef {Object} FormItemProps
 */
export interface FormItemProps {
    /**
     * 表单项形态，默认 horizontal
     */
    type?: 'vertical' | 'horizontal'; // 默认 horizontal
    /**
     * 输入框类型
     * 仅支持para-ui/code/里面有的数据组件
     */
    itemType?: formInputType;
    /**
     * 输入框类型
     * 仅支持para-ui/code/里面有的数据组件
     */
    InputType?: formInputType;
    /**
     * 输入框其他属性配置
     */
    inputProps?: inputProps;
    /**
     * label props
     */
    labelProps?: LabelProps;
    /**
     * 报错提示其他配置
     */
    helperTextProps?: HelperTextProps;
    /**
     * 文字宽度， 只对 type === vertical，状态下生效
     */
    labelWidth?: number; // label宽度，只在  type === vertical 情况下生效，就是横
    /**
     * 是否禁用
     */
    disabled?: boolean;
    /**
     * 值改变传出
     */
    change?: (value: any) => void;
    /**
     * 不显示 该选项
     */
    hide?: boolean;
    /**
     * 提示。会有label上出现个图标提示
     */
    tips?: string;
    /**
     * 文字描述
     */
    label?: string | ((props: FormItemProps) => ReactNode);
    /**
     * 隐藏 label
     */
    hideLabel?: boolean;
    /**
     * 隐藏 error
     */
    hideError?: boolean;
    /**
     * name，一般对应后台属性，需要唯一性
     */
    name: string;
    /**
     * 校验规则
     */
    rules?: ruleType;
    /**
     * 设置值的方法
     */
    setValue?: Function;
    /**
     * 报错信息
     */
    errorMessage?: string;
    /**
     * 回填数据
     */
    backData?: { [name: string]: any };
    /**
     * 是否启用必填框，不允许输入纯空格
     */
    disOnlySpace?: boolean;
    /**
     * 必填显示渲染方式
     */
    requiredElement?: ReactElement | string;
    /**
     * 隐藏默认必填标记
     */
    disRequiredElement?: boolean;

    /**
     * 其他配置
     */
    [name: string]: any;

    /**
     * 自定义class
     */
    className?: string;
    /**
     * 默认值
     * 会被backData，回填数据替换
     */
    defaultValue?: any;
    /**
     * 是否是paraui表单组件
     * */
    isComponent?: boolean;
}

/**
 * form 表单单行组件
 * @author zhanzl
 * @description 用于根据配置自动生成表单
 */
const FormItem: FC<FormItemProps> = props => {
    const {
        type = 'horizontal',
        labelWidth,
        tips,
        label,
        itemType,
        InputType = itemType,
        setValue,
        errorMessage,
        hideLabel,
        backData = {},
        defaultValue,
        name,
        hideError = false,
        className = '',
        labelProps,
        helperTextProps,
        requiredElement,
        disRequiredElement = false
    } = props;
    if (backData[name] === undefined) {
        backData[name] = defaultValue;
    }
    /**
     * 接受设置报错信息方法
     * @type {Function}
     */
    const setErrorTips = React.useRef<Function>();
    /**
     * 设置错误信息
     */
    const setError = (error: string) => {
        setErrorTips.current && setErrorTips.current(error);
    };
    /**
     * 用于判断是否是 vertical 模式如果是则添加相应的外层
     */
    const TypeLayout: FC<any> = props => {
        return type === 'vertical' ? (
            <div
                className={`form-content-vertical form-content-vertical-${name}`}
                style={{ width: `calc(100% - ${labelWidth}px)` }}
            >
                {props.children}
            </div>
        ) : (
            props.children
        );
    };
    /**
     * 展示label
     */
    const showLabel = React.useCallback(() => {
        if (!label) return '';
        return typeof label === 'string' ? label : label(props);
    }, [label]);

    /** 处理className */
    const handClass = () => {
        let str: string = `${$prefixCls}-form-item ${$prefixCls}-form-item-${name}`;
        if (className) str += ` ${className}`;
        if (typeof InputType === 'string' && formInputTypeJson[InputType]) {
            str += ` ${$prefixCls}-form-item-${InputType}`;
        }
        return str;
    };

    return (
        <div className={handClass()}>
            {!hideLabel && (
                <div
                    className={clsx(`form-label form-label-${name}`, type === 'vertical' && 'form-label-vertical')}
                    style={{ width: type === 'vertical' ? `${labelWidth}px` : '' }}
                >
                    <Label
                        className={clsx('form-labe-text', tips && 'form-labe-text-hastips')}
                        label={showLabel()}
                        required={!!props?.rules?.validate?.required}
                        tooltip={tips}
                        tooltipIcon={disRequiredElement ? '' : requiredElement}
                        {...labelProps}
                    />
                </div>
            )}
            <TypeLayout>
                <div className={`form-edit form-edit-${name}`}>
                    {!props.children ? (
                        <ItemType
                            setError={setError}
                            error={!!errorMessage}
                            itemType={InputType}
                            backData={backData}
                            {...props}
                            setValue={setValue}
                        />
                    ) : (
                        props.children
                    )}
                </div>
                {!hideError && (
                    <div className={`form-error form-error-${name}`}>
                        <ErrorTips
                            getSetError={(fuc: Function) => (setErrorTips.current = fuc)}
                            helperTextProps={helperTextProps}
                            errorMessage={errorMessage}
                        />
                    </div>
                )}
            </TypeLayout>
        </div>
    );
};

export default FormItem;
