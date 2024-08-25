/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 表单项
 */
import React, {
    useContext,
    useEffect,
    useRef,
    useMemo,
    ReactNode,
    cloneElement,
    ReactElement,
    isValidElement,
    CSSProperties,
    Children
} from 'react';
import { Field, FieldContext, ListContext } from 'rc-field-form';
import type { FieldProps } from 'rc-field-form/lib/Field';
import type { InternalNamePath, Meta } from 'rc-field-form/lib/interface';
import useState from 'rc-util/lib/hooks/useState';
import { supportRef } from 'rc-util/lib/ref';
import type { FormInstance, FormItemLayout } from '../Form';
import type { FormItemInputProps } from '../FormItemInput';
import MemoInput from './MemoInput';
import type { FormItemLabelProps } from '../FormItemLabel';
import { FormContext, NoStyleItemContext } from '../context';
import type { ReportMetaChange } from '../context';
import useChildren from '../hooks/useChildren';
import useFrameState from '../hooks/useFrameState';
import useItemRef from '../hooks/useItemRef';
import { getFieldId, toArray } from '../util';
import ItemHolder from './ItemHolder';
import StatusProvider from './StatusProvider';

type RenderChildren<Values = any> = (form: FormInstance<Values>) => ReactNode; // 渲染子元素
type RcFieldProps<Values = any> = Omit<FieldProps<Values>, 'children'>; // rc-field-form 组件除 children 属性外的其他属性
type ChildrenType<Values = any> = RenderChildren<Values> | ReactNode; // 子元素类型
// 校验错误信息
interface FieldError {
    errors: string[];
    warnings: string[];
}
// 校验状态
const ValidateStatuses = ['success', 'warning', 'error', 'validating', ''] as const;
// 校验状态类型
export type ValidateStatus = (typeof ValidateStatuses)[number];

export type FeedbackIcons = (itemStatus: { status: ValidateStatus; errors?: ReactNode[]; warnings?: ReactNode[] }) => {
    [key in ValidateStatus]?: ReactNode;
};

export interface FormItemProps<Values = any> extends FormItemLabelProps, FormItemInputProps, RcFieldProps<Values> {
    noStyle?: boolean; // 是否无样式
    style?: CSSProperties; // 自定义样式
    className?: string; // 自定义类名
    children?: ChildrenType<Values>; // 子元素
    id?: string; // 表单项id
    hasFeedback?: boolean; // 是否显示校验反馈图标
    validateStatus?: ValidateStatus; // 校验状态
    required?: boolean; // 是否必填
    hidden?: boolean; // 是否隐藏
    initialValue?: any; // 初始值
    messageVariables?: Record<string, string>; // 自定义错误信息变量
    layout?: FormItemLayout; // 布局
    hideError?: boolean; // 隐藏 error
    disabled?: boolean; // 禁用
}
export interface ItemHolderProps extends FormItemProps {
    errors: ReactNode[]; // 错误信息
    warnings: ReactNode[]; // 警告信息
    meta: Meta; // 元数据
    children?: ReactNode; // 子元素
    fieldId?: string; // 字段id
    isRequired?: boolean; // 是否必填
    onSubItemMetaChange: ReportMetaChange; // 子项元数据更新
}

// 初始化-当前表单的元数据
function genEmptyMeta(): Meta {
    return {
        errors: [],
        warnings: [],
        touched: false,
        validating: false,
        name: [],
        validated: false
    };
}
const NAME_SPLIT = '__SPLIT__';
function InternalFormItem<Values = any>(props: FormItemProps<Values>): ReactElement {
    const {
        noStyle,
        shouldUpdate,
        dependencies,
        messageVariables,
        trigger = 'onChange',
        validateTrigger,
        children,
        required,
        hidden,
        rules,
        name,
        label,
        disabled,
        help
    } = props;
    // form name
    const { prefixCls, name: formName, disabled: formDisabled } = useContext(FormContext);

    const mergedChildren = useChildren(children);

    const isRenderProps = typeof mergedChildren === 'function'; // 是否是函数
    const notifyParentMetaChange = useContext(NoStyleItemContext); // 通知父级元数据更新

    const { validateTrigger: contextValidateTrigger } = useContext(FieldContext); // 校验时机
    const mergedValidateTrigger = validateTrigger !== undefined ? validateTrigger : contextValidateTrigger; // 合并校验时机

    const [hasName, setHasName] = React.useState<boolean>(false); // formItem 是否有 name

    useEffect(() => {
        setHasName(name !== undefined && name !== null);
    }, [name]);

    /** === noStyle === */
    const listContext = useContext(ListContext);
    const fieldKeyPathRef = useRef<InternalNamePath>();

    /** === 错误 begin === */
    const [subFieldErrors, setSubFieldErrors] = useFrameState<Record<string, FieldError>>({}); // 收集子字段错误
    const [meta, setMeta] = useState<Meta>(() => genEmptyMeta()); // 当前表单的元数据

    /**
     * 更新元数据
     */
    const onMetaChange = (nextMeta: Meta & { destroy?: boolean }) => {
        const keyInfo = listContext?.getKey(nextMeta.name);

        // 销毁则将重置整个表单项
        setMeta(nextMeta.destroy ? genEmptyMeta() : nextMeta, true);

        if (noStyle && help !== false && notifyParentMetaChange) {
            let namePath = nextMeta.name;

            if (!nextMeta.destroy) {
                if (keyInfo !== undefined) {
                    const [fieldKey, restPath] = keyInfo;

                    namePath = [fieldKey, ...restPath];
                    fieldKeyPathRef.current = namePath;
                }
            } else {
                namePath = fieldKeyPathRef.current || namePath;
            }
            notifyParentMetaChange(nextMeta, namePath);
        }
    };

    // 将 noStyle 字段错误收集到顶部 FormItem
    const onSubItemMetaChange: ItemHolderProps['onSubItemMetaChange'] = (subMeta, uniqueKeys) => {
        // noStyle 子项触发
        setSubFieldErrors(prevSubFieldErrors => {
            const clone = {
                ...prevSubFieldErrors
            };

            // name: ['user', 1] + key: [4] = ['user', 4]
            const mergedNamePath = [...subMeta.name.slice(0, -1), ...uniqueKeys];
            const mergedNameKey = mergedNamePath.join(NAME_SPLIT);

            if ((subMeta as any).destroy) {
                // 删除
                delete clone[mergedNameKey];
            } else {
                // 更新
                clone[mergedNameKey] = subMeta;
            }

            return clone;
        });
    };

    // 合并错误
    const [mergedErrors, mergedWarnings] = useMemo(() => {
        const errorList: string[] = [...meta.errors];
        const warningList: string[] = [...meta.warnings];

        Object.values(subFieldErrors).forEach(subFieldError => {
            errorList.push(...(subFieldError.errors || []));
            warningList.push(...(subFieldError.warnings || []));
        });

        return [errorList, warningList];
    }, [subFieldErrors, meta.errors, meta.warnings]);
    /** === 错误 end === */

    const getItemRef = useItemRef();

    // 渲染布局
    const renderLayout = (
        baseChildren: ReactNode,
        fieldId?: string,
        isRequired?: boolean,
        control?: Record<string, any>
    ): ReactNode => {
        if (noStyle && !hidden) {
            return (
                <>
                    {Children.map(baseChildren, child =>
                        cloneElement(child as ReactElement, {
                            ...control,
                            name,
                            disabled: disabled ?? formDisabled
                        })
                    )}
                </>
                // <StatusProvider
                //     prefixCls={prefixCls}
                //     hasFeedback={props.hasFeedback}
                //     validateStatus={props.validateStatus}
                //     meta={meta}
                //     errors={mergedErrors}
                //     warnings={mergedWarnings}
                //     noStyle
                // >

                // </StatusProvider>
            );
        }

        return (
            <ItemHolder
                {...props}
                fieldId={fieldId}
                required={required ?? isRequired}
                errors={mergedErrors}
                warnings={mergedWarnings}
                meta={meta}
                onSubItemMetaChange={onSubItemMetaChange}
            >
                {Children.map(baseChildren, child =>
                    cloneElement(child as ReactElement, {
                        ...control,
                        name,
                        disabled: disabled ?? formDisabled
                    })
                )}
            </ItemHolder>
        );
    };

    if (!hasName && !isRenderProps && !dependencies) {
        return renderLayout(mergedChildren) as JSX.Element;
    }

    let variables: Record<string, string> = {};
    if (typeof label === 'string') {
        variables.label = label;
    } else if (name) {
        variables.label = String(name);
    }
    if (messageVariables) {
        variables = { ...variables, ...messageVariables };
    }

    // const variables = useRef<Record<string, string>>({}); // 错误信息变量

    // useEffect(() => {
    //     // TODO: 优化
    //     if (typeof label === 'string') {
    //         variables.current.label = label;
    //     } else if (name) {
    //         variables.current.label = String(name);
    //     }
    //     if (messageVariables) {
    //         variables.current = { ...variables.current, ...messageVariables };
    //     }
    // }, [label, name, messageVariables]);

    const getChildNode = ({ control, fieldId, isRequired, mergedName }: Record<string, any>) => {
        if (!isValidElement(mergedChildren)) return null;

        const childProps = { ...mergedChildren.props, ...control };

        if (!childProps.fieldId) {
            childProps.fieldId = fieldId;
        }

        if (help || mergedErrors.length > 0 || mergedWarnings.length > 0) {
            const describedbyArr = [];

            if (help || mergedErrors.length > 0) {
                describedbyArr.push(`${fieldId}_help`);
            }

            childProps['aria-describedby'] = describedbyArr.join(' ');
        }

        if (mergedErrors.length > 0) {
            childProps['aria-invalid'] = 'true';
        }

        if (isRequired) {
            childProps['aria-required'] = 'true';
        }

        if (supportRef(mergedChildren)) {
            childProps.ref = getItemRef(mergedName, mergedChildren);
        }

        // 用户源事件处理程序
        const triggers = new Set<string>([...toArray(trigger), ...toArray(mergedValidateTrigger)]);

        triggers.forEach(eventName => {
            childProps[eventName] = (...args: any[]) => {
                control[eventName]?.(...args);
                mergedChildren.props[eventName]?.(...args);
            };
        });

        // 需要 watch 的 props 列表 -> 如果 MemoInput 发生变化 -> 重新渲染
        const watchingChildProps = [
            childProps['aria-required'],
            childProps['aria-invalid'],
            childProps['aria-describedby']
        ];

        return (
            <MemoInput
                control={control}
                update={mergedChildren}
                childProps={watchingChildProps}
            >
                {cloneElement(mergedChildren, childProps)}
            </MemoInput>
        );
    };

    return (
        <Field
            {...props}
            messageVariables={variables}
            trigger={trigger}
            validateTrigger={mergedValidateTrigger}
            onMetaChange={onMetaChange}
        >
            {(control, renderMeta, context) => {
                // 合并name
                const mergedName = toArray(name).length && renderMeta ? renderMeta.name : [];
                // 合并id
                const fieldId = getFieldId(mergedName, formName);
                // 是否为必填项
                const isRequired =
                    required !== undefined
                        ? required
                        : !!rules?.some(rule => {
                              if (rule && typeof rule === 'object' && rule.required && !rule.warningOnly) {
                                  return true;
                              }
                              if (typeof rule === 'function') {
                                  const ruleEntity = rule(context);
                                  return ruleEntity?.required && !ruleEntity?.warningOnly;
                              }
                              return false;
                          });
                // 合并control
                const mergedControl: typeof control = {
                    ...control
                };
                // 子节点
                let childNode: ReactNode = null;

                if (Array.isArray(mergedChildren) && hasName) {
                    childNode = mergedChildren;
                } else if (isValidElement(mergedChildren)) {
                    childNode = getChildNode({ control: mergedControl, fieldId, isRequired, mergedName });
                } else if (isRenderProps && (shouldUpdate || dependencies) && !hasName) {
                    childNode = mergedChildren(context as any);
                } else {
                    childNode = mergedChildren as ReactNode;
                }
                return renderLayout(childNode, fieldId, isRequired, mergedControl);
            }}
        </Field>
    );
}

type InternalFormItemType = typeof InternalFormItem;

const FieldFormItem = InternalFormItem as InternalFormItemType;

export default FieldFormItem;
