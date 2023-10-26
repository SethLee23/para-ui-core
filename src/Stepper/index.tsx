/**
 * @author Hanz
 * @date 2022/6/7 下午4:02
 * @description stepper
 */
import React from 'react';
import RcSteps from 'rc-steps';
import IconsMap from './icons';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import clsx from 'clsx';
import AutoTips from '../AutoTips';
import Close from '@para-ui/icons/Close';
import './index.scss';

type StepItem =
    | string
    | {
          label?: React.ReactNode;
          icon?: React.ReactNode;
          description?: React.ReactNode;
          [name: string]: any /** 步骤状态 */;
      };

//步骤条属性
export interface StepperProps {
    /** cls */
    className?: string;
    /** 当前步骤 */
    current?: number;
    /** 发生err的步骤 */
    errorStep?: number;
    /** 指定步骤条方向 */
    direction?: 'horizontal' | 'vertical';
    style?: React.CSSProperties;
    /**
     * 步骤条数据
     * number : Array<string>
     * icon : Array<{ label: string, icon: ReactNode }>
     */
    steps?: StepItem[];

    [name: string]: any;
}

//步骤属性
export interface StepProps {
    /** 步骤cls */
    className?: string;
    /** 步骤描述 */
    description?: React.ReactNode;
    /** 步骤图标 */
    icon?: React.ReactNode;
    /** 点击步骤时触发 */
    onClick?: React.MouseEventHandler<HTMLElement>;
    /** 步骤状态 */
    status?: 'wait' | 'process' | 'finish' | 'error';
    /** 禁用点击 */
    disabled?: boolean;
    /** 标题 */
    title?: React.ReactNode;
    /** 子标题 */
    subTitle?: React.ReactNode;
    /** 步骤样式 */
    style?: React.CSSProperties;
}

interface StepsType extends React.FC<StepperProps> {
    /** 步骤组件 */
    Step: typeof RcSteps.Step;
}

//steps
export const Stepper: StepsType = props => {
    const { current = 0, errorStep, steps, direction = 'horizontal', children, className, ...restProps } = props;

    const prefixCls = `${$rcPrefixCls}-stepper`;
    //内置finish、error 图标
    const icons = {
        finish: IconsMap['done'],
        error: IconsMap['done']
    };
    //步骤图标渲染
    const stepIconRender = ({
        node,
        status
    }: {
        node: React.ReactNode;
        index: number;
        status: string;
        title: string | React.ReactNode;
        description: string | React.ReactNode;
    }) => {
        if (status === 'finish') {
            return React.cloneElement(node as React.ReactElement, {}, IconsMap['done']);
        }
        return node;
    };

    //渲染Step
    const renderStep = () => {
        if (!steps?.length) return children;
        return steps.map((item: StepItem, index: number) => {
            let label: React.ReactNode = '';
            let description: React.ReactNode = '';
            let icon: React.ReactNode = null;
            const isErr = index === errorStep;
            if (typeof item === 'string') {
                label = item;
                icon = isErr ? <Close size="medium" /> : IconsMap[index + 1];
            } else if (typeof item === 'object') {
                label = item.label;
                description = item.description;
                icon = isErr ? <Close size="medium" /> : item.icon || IconsMap[index + 1];
            }
            return (
                <Stepper.Step
                    description={<AutoTips>{description}</AutoTips>}
                    title={<AutoTips>{label}</AutoTips>}
                    status={index === errorStep ? 'error' : undefined}
                    icon={icon}
                    key={index}
                ></Stepper.Step>
            );
        });
    };

    return (
        <RcSteps
            {...restProps}
            className={clsx(`${$prefixCls}-stepper`, className)}
            current={current}
            icons={icons}
            direction={direction}
            stepIcon={stepIconRender}
            prefixCls={prefixCls}
        >
            {renderStep()}
        </RcSteps>
    );
};

Stepper.Step = RcSteps.Step;

export default Stepper;
