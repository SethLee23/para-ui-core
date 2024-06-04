import { HelperTextProps } from '../HelperText';
import { LabelProps } from '../Label';
import { DeepClone } from '@paraview/lib';
import React, { FC, FormHTMLAttributes, ReactElement } from 'react';
import FormItem, { FormItemProps } from '../FormItem';
import { ItemTypeProps } from '../FormItem/itemType';
import validate from '../FormItem/validateFunction';
import {$prefixCls} from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from '../FormItem/lang';

/**
 * form 表单原始属性
 */
type FormHtmlProps = FormHTMLAttributes<HTMLFormElement>;

/**
 * 配置项项类型
 */
export type configListProps = Array<FormItemProps>;

/**
 * form 表单组件属性
 * @typedef {object} FormProps
 */
export interface FormProps {
    /**
     * form 表单对象存储关键数据和校验方法
     * @property {Function} check 表单校验方法
     * @property {configListProps} items 配置项，最后经过加工的合计
     * @property {{ [name: string]: any }} values 已经保存的值的键值对
     * @property {Function} refreshForm 强制刷新表单状态
     */
    form?: React.MutableRefObject<{
        /**
         * 校验表单方法，校验成功返回表单的键值对
         * @return {false | {[name: string]: any}}
         */
        check?: Function;
        /**
         * 存储所有表单item最后的配置，方便提交时做总的校验
         */
        items?: { [name: string]: ItemTypeProps };
        /**
         * 所有值
         */
        values?: { [name: string]: any };
        /**
         * 强制刷新表单状态方法
         */
        refreshForm?: (list: Array<FormItemProps> | '', bData?: { [name: string]: any }) => void;
        /**
         * 对象数据集合
         */
        refData?: RefDataProps;
        /**
         * 获取生效项目的值对象，会过滤掉不显示或是不启用的项目的值，
         */
        getValidValues?: Function;
        /**
         * 重置表单
         */
        reset?: Function;
        /**
         * 清空表单数据
         * 允许清空单个
         */
        clear?: (name?: string | string[]) => void;
    }>;
    /**
     * from 表单的默认属性
     */
    FormProps?: FormHtmlProps;
    /**
     * 表单的主要类型 vertical 为竖布局，horizontal为横布局，默认为 horizontal.会被 configList的配置覆盖
     */
    type?: 'vertical' | 'horizontal';
    /**
     * 获取表单的校验方法，会传出表单的校验方法
     */
    getCheckForm?: (checkFrom: Function) => {}; //检查整个表单的方法，校验通过会返回，表单的值集合
    /**
     * 输入框内容改变传出
     * @param {string} name 表单项的name
     * @param {any} value 当前表单输入项修改的值
     */
    onChange?: (name: string, value: any) => void;
    /**
     * 强制刷新配置
     * @param {Function} configHook 传出内部设置表单项，和回填参数的 hook方法
     */
    getForcedRefresh?: (setConfigHook: (configList: configListProps, bData?: { [name: string]: any }) => void) => void;
    /**
     * 表单项的配置
     */
    configList?: configListProps;
    /**
     * 回填数据
     */
    backData?: { [name: string]: any };
    /**
     * 是否禁用
     */
    disabled?: boolean;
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
     * className
     */
    className?: string;
    /**
     * 标题其他配置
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
}

/**
 * form 存储各种参数的集合类型
 */
interface RefDataProps {
    /**
     * 存储所有表单item最后的配置，方便提交时做总的校验
     */
    allItems: { [name: string]: ItemTypeProps };
    /**
     * 存储所有表单item校验的状态,用于动态更新后仍然能保持住报错信息
     */
    itemsCheckStatus: { [name: string]: boolean | null };
    /**
     * 存储所有表单item校验的报错信息
     */
    itemsCheckMessage: { [name: string]: string };
    /**
     * 表单保存的值集合
     */
    allValues: { [name: string]: any };
    /**
     * 最新配置信息
     */
    configList: configListProps;
}

/**
 * form 表单组件
 * @author zhanzl
 * @param {Object} form 表单对象，可以存储校验方法和其他关键数据
 * @param {configListProps} configList 表单项配置数组
 * @param {boolean} disabled 是否启用禁用状态，所有输入框禁止输入
 * @param {Function} onChange 表单选项改变传出
 * @param {string} type 表单形态 竖布局 或 横布局，默认横
 * @description 用于根据配置自动生成表单
 */
const Form: FC<FormProps> = (props) => {
    const intl = useFormatMessage('FormItem', localeJson);
    const {
        className = '',
        FormProps,
        requiredElement,
        disRequiredElement,
        configList,
        type,
        getCheckForm,
        backData,
        disabled,
        onChange,
        getForcedRefresh,
        labelProps,
        helperTextProps,
        form,
        labelWidth = 60,
        disOnlySpace = true
    } = props;
    const frstBackData = React.useRef((backData && DeepClone(backData)) || {});
    const firstConfigList = React.useRef(configList);
    /**
     * item配置项目
     */
    const [itemsConfig, setItemsConfig] = React.useState(configList);
    /**
     * 更新表单项
     */
    const [refresh, setRefresh] = React.useState<number>(Math.random());
    /**
     * 用于存储所有常用数据
     */
    const refData = React.useRef<RefDataProps>({
        allItems: {},
        itemsCheckStatus: {},
        itemsCheckMessage: {},
        configList: configList || [],
        allValues: (backData && DeepClone(backData)) || {}
    });
    /**
     * 强制刷新表单参数
     * @param {Array<FormItemProps>} list 表单项配置
     * @param { [name: string]: any } bData 回填数据
     */
    const refreshForm = (list: Array<FormItemProps> | '', bData?: { [name: string]: any }) => {
        if (bData)
            for (const key in bData) {
                refData.current.allValues[key] = bData[key];
            }
        setItemsConfig(list || (itemsConfig && [...itemsConfig]));
    };
    /**
     * 保存值 和 最后的 item 对象
     * @param {string} name 表单项 name
     * @param {string} type 需要设置值的类型 value | item | status | initValue | message
     * @param {any} value 需要设置的值
     */
    const setValue = (name: string, type: 'value' | 'item' | 'status' | 'initValue' | 'message', value: any) => {
        switch (type) {
            // 设置校验状态，自定义类型的表格设置，如果有一个是false，最终校验都不会通过
            case 'status':
                refData.current.itemsCheckStatus[name] = value;
                break;
            // 存储报错信息，防止表单刷新后，报错信息和状态丢失
            case 'message':
                refData.current.itemsCheckMessage[name] = value;
                break;
            // 存储加工之后的item 对象
            case 'item':
                refData.current.allItems[name] = value;
                break;
            // 初始化赋值
            case 'initValue':
                refData.current.allValues[name] = value;
                break;
            // 赋值,会触发表单的onChange事件
            default:
                refData.current.allValues[name] = value;
                onChange && onChange(name, value);
                break;
        }
    };
    /**
     * 校验表单校验状态
     * @return {boolean | { [name: string]: any }} 返回 校验错误false，如果校验通过则返回表单所有值
     */
    const checkFrom: Function = () => {
        let errorCount = 0;
        for (let i = 0; i < refData.current.configList.length; i++) {
            const key = refData.current.configList[i].name;
            const tItem = refData.current.allItems[key];
            // 判断是否已经校验过了 或是 不需要校验，直接跳过
            if (tItem.disabled || tItem.hide || refData.current.itemsCheckStatus[key] === true) continue;
            if (refData.current.itemsCheckStatus[key] === false) {
                errorCount++;
                continue;
            }
            const msg = validate(tItem, refData.current.allValues[key],intl);
            if (msg) {
                errorCount++;
                if (typeof msg === 'string') refData.current.itemsCheckMessage[key] = msg;
                tItem.setErrorMsg && tItem.setErrorMsg(msg);
            }
        }
        return !errorCount && refData.current.allValues;
    };
    /**
     * 过滤有效值
     */
    const getValidValues = () => {
        const tObj: { [key: string]: any } = {};
        for (let i = 0; i < refData.current.configList.length; i++) {
            const item = refData.current.configList[i];
            if (!item.hide && refData.current.allValues[item.name]) {
                tObj[item.name] = refData.current.allValues[item.name];
            }
        }
        return tObj;
    };
    /**
     * 重置表单
     */
    const resetForm = (isClear = false, name?: string | string[]) => {
        if (!isClear || !name) {
            refData.current = {
                allItems: {},
                itemsCheckStatus: {},
                itemsCheckMessage: {},
                configList: firstConfigList.current || [],
                allValues: {}
            };
            if (frstBackData.current && !isClear)
                for (const key in frstBackData.current) {
                    refData.current.allValues[key] = frstBackData.current[key];
                }
        } else {
            if (typeof name === 'string') {
                setValue(name, 'status', undefined);
                setValue(name, 'message', '');
                setValue(name, 'initValue', undefined);
            } else {
                name.forEach(key => {
                    setValue(key, 'status', undefined);
                    setValue(key, 'message', '');
                    setValue(key, 'initValue', undefined);
                });
            }
        }
        setItemsConfig(firstConfigList.current);
        setRefresh(Math.random());
    };
    /**
     * 传出校验方法
     */
    React.useEffect(() => {
        getCheckForm && getCheckForm(checkFrom);
        getForcedRefresh && getForcedRefresh(refreshForm);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [getCheckForm, getForcedRefresh]);
    /**
     * 更新值
     */
    React.useEffect(() => {
        if (backData)
            for (const key in backData) {
                refData.current.allValues[key] = backData[key];
            }
        setRefresh(Math.random());
    }, [backData]);
    /**
     * 更新配置
     */
    React.useEffect(() => {
        setItemsConfig(configList);
    }, [configList]);
    /**
     * 更新表单最新配置
     */
    React.useEffect(() => {
        refData.current.configList = itemsConfig || [];
    }, [itemsConfig]);
    /**
     * 表单对象赋值
     */
    React.useEffect(() => {
        if (form) {
            form.current = {
                get refreshForm() {
                    return refreshForm;
                },
                get check() {
                    return checkFrom;
                },
                get items() {
                    return refData.current.allItems;
                },
                get values() {
                    return refData.current.allValues;
                },
                get refData() {
                    return refData.current;
                },
                get getValidValues() {
                    return getValidValues;
                },
                get reset() {
                    return resetForm;
                },
                get clear() {
                    return (name?: string | string[]) => {
                        resetForm(true, name);
                    };
                }
            };
        }
    }, [form]);

    const cRender = React.useMemo(() => {
        return (
            <div className={`form-content ${className}`}>
                {itemsConfig &&
                    itemsConfig.length > 0 &&
                    itemsConfig.map((item, idx: number) => {
                        // 不显示则提前保存最后值
                        item.hide && setValue(item.name, 'item', item);
                        return (
                            !item.hide && (
                                <FormItem
                                    key={`form-item-${idx}-${refresh}`}
                                    type={type}
                                    disabled={disabled}
                                    disOnlySpace={disOnlySpace}
                                    errorMessage={refData.current.itemsCheckMessage[item.name]}
                                    requiredElement={requiredElement}
                                    disRequiredElement={disRequiredElement}
                                    labelProps={labelProps}
                                    helperTextProps={helperTextProps}
                                    llabelWidth={labelWidth}
                                    {...item}
                                    backData={refData.current.allValues}
                                    setValue={setValue}
                                />
                            )
                        );
                    })}
            </div>
        )
    }, [className, itemsConfig, onChange, refresh, labelWidth, type, disabled, disOnlySpace, requiredElement, disRequiredElement, labelProps, helperTextProps])

    return (
        <form
            {...FormProps}
            className={`${$prefixCls}-form`}
        >
            {cRender}
        </form>
    );
};

export default Form;
