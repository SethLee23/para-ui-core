/**
 * @author linhd
 * @date 2022/11/29 10:33 AM
 * @description 密码规则
 */
import React, {FunctionComponent, ReactNode, useState, useEffect} from 'react';
import {$prefixCls} from "../GlobalContext/constant";
import CloseCircleF from "@para-ui/icons/CloseCircleF";
import CheckCircleF from "@para-ui/icons/CheckCircleF";
import './index.scss';

export interface PasswordRulesConfigItemProps {
    /** 文案 */
    label?: ReactNode;
    /** 正则 正则表达式 */
    reg?: any;
    /** 自定义校验方法
     *    item: 当前项配置
     *    value: 校验值
     *  返回值：
     *    boolean: 表示是否校验通过，true通过
     *    ReactNode: 校验失败，当前显示的文本
     */
    validator?: (item: PasswordRulesConfigItemProps, value: string) => boolean | ReactNode;
    /** 校验结果 */
    result?: boolean | ReactNode;

    [name: string]: any;
}

export interface PasswordRulesConfigProps {
    /** 标题 */
    title?: ReactNode;
    /** 渲染类型 图标 / 序列，默认图标 */
    type?: 'icon' | 'order';
    /** 规则列表 */
    list?: PasswordRulesConfigItemProps[];

    [name: string]: any;
}

export interface PasswordRulesProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 是否带有边框阴影 */
    boxShadow?: boolean;
    /** 需要校验的值 */
    value?: string;
    /** 配置 */
    config?: PasswordRulesConfigProps | PasswordRulesConfigProps[];
    /**
     * 校验结果全部回调
     * true: 全部通过
     * false: 全部未通过
     * undefined: 未全部通过
     * */
    onCheckAll?: (bol: boolean | undefined) => void;

    [name: string]: any;
}

const PasswordRules: FunctionComponent<PasswordRulesProps> = (props: PasswordRulesProps) => {
    const {
        className,
        style,
        boxShadow = false,
        value,
        config,
        onCheckAll
    } = props;
    const [configCom, setConfigCom] = useState<PasswordRulesConfigProps[]>([])

    useEffect(() => {
        let bol: boolean | undefined = undefined;
        const obj: { error?: true, success?: true } = {};
        const configHand: PasswordRulesConfigProps[] = handConfig();
        configHand.forEach((item: PasswordRulesConfigProps) => {
            const list: PasswordRulesConfigItemProps[] = item.list || [];
            list.forEach((listItem: PasswordRulesConfigItemProps) => {
                // 判断校验
                let result: boolean | ReactNode;
                if (value !== undefined) {
                    // 正则
                    if (listItem.reg) {
                        try {
                            result = listItem.reg.test(value)
                        } catch (e) {
                            console.log(e);
                        }
                    }
                    if (listItem.validator) {
                        result = listItem.validator(listItem, value);
                    }
                }
                listItem.result = result;
                if (result !== undefined) {
                    obj[listItem.result === true ? 'success' : 'error'] = true;
                }
            })
        })
        setConfigCom(configHand);
        if (obj.error && !obj.success) {
            bol = false;
        }
        if (obj.success && !obj.error) {
            bol = true;
        }
        onCheckAll && onCheckAll(bol);
    }, [value, config, onCheckAll]);
    const handConfig = () => {
        if (!config) return [];
        return config instanceof Array ? config : [config];
    }

    /** 处理每一项 */
    const handContentItem = (item: PasswordRulesConfigProps) => {
        const list: PasswordRulesConfigItemProps[] = item.list || [];
        const type: 'icon' | 'order' = item.type || 'icon';

        const handRuleItem = (listItem: PasswordRulesConfigItemProps, inx: number) => {
            // 判断校验
            let result: boolean | ReactNode = listItem.result;

            // 处理标志
            const handFlag = () => {
                if (type === 'order') {
                    return inx + 1 + '、';
                }
                if (result === true) return <CheckCircleF />; // 成功
                return <CloseCircleF />;
            }

            // 处理内容
            const handLabel = () => {
                if (typeof result !== "boolean" && result) return result;
                return listItem.label;
            }

            // 处理样式
            const handClassRulesItem = () => {
                let str: string = 'rules-item-detail';
                str += ' rules-item-detail-' + type;
                if (typeof result === "boolean" && result) {
                    str += ' rules-item-detail-success';
                } else {
                    if (result !== undefined) str += ' rules-item-detail-error';
                }
                return str;
            }

            return (
                <div className={handClassRulesItem()} key={inx}>
                    <span className="item-flag">{handFlag()}</span>
                    <span className="item-label">{handLabel()}</span>
                </div>
            )
        }

        return (
            <div className="password-rules-item-content">
                {
                    list.map((listItem: PasswordRulesConfigItemProps, index: number) => {
                        return handRuleItem(listItem, index);
                    })
                }
            </div>
        )
    }

    /** 处理className */
    const handClass = () => {
        let str: string = $prefixCls + '-password-rules';
        if (className) str += ' ' + className;
        if (boxShadow) str += ' ' + $prefixCls + '-password-rules-box-shadow';
        return str;
    }

    return (
        <div
            className={handClass()}
            style={style}
        >
            {
                configCom.map((item: PasswordRulesConfigProps, index: number) => {
                    return (
                        <div className={'password-rules-item'} key={index}>
                            <div className="password-rules-item-title">{item.title}</div>
                            {handContentItem(item)}
                        </div>
                    )
                })
            }
        </div>
    )
}

export default PasswordRules;
