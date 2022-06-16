/**
 * @author Hanz
 * @date 2022/6/7 下午4:02
 * @description stepper
 */
import React from 'react';
import RcSteps from 'rc-steps';
import IconsMap from './icons';
import './index.scss';

type StepItem = string | { label?: React.ReactNode, icon?: React.ReactNode, [name: string]: any };

export interface StepperProps {
    // type?: 'default' | 'navigation';
    className?: string;
    /** 当前步骤 */
    current?: number;
    direction?: 'horizontal' | 'vertical';
    // iconPrefix?: string;
    // initial?: number;
    // labelPlacement?: 'horizontal' | 'vertical';
    // prefixCls?: string;
    // progressDot?: boolean | ProgressDotRender;
    // responsive?: boolean;
    // size?: 'default' | 'small';
    // status?: 'wait' | 'process' | 'finish' | 'error';
    style?: React.CSSProperties;
    // percent?: number;
    // onChange?: (current: number) => void;
    /** 数字或图标 */
    mode?: 'number' | 'icon';
    /** 当前步骤 */
    activeStep?: number;
    /** 步骤条水平或垂直 */
    orientation?: 'horizontal' | 'vertical';
    /**
     * 步骤条数据
     * number : Array<string>
     * icon : Array<{ label: string, icon: ReactNode }>
     */
    steps?: StepItem[];

    [name: string]: any;
}

export interface StepProps {
    className?: string;
    description?: React.ReactNode;
    icon?: React.ReactNode;
    onClick?: React.MouseEventHandler<HTMLElement>;
    status?: 'wait' | 'process' | 'finish' | 'error';
    disabled?: boolean;
    title?: React.ReactNode;
    subTitle?: React.ReactNode;
    style?: React.CSSProperties;
}

interface StepsType extends React.FC<StepperProps> {
    Step: typeof RcSteps.Step;
}

//steps
export const Stepper: StepsType = (props) => {
    const {
        current = 0,
        activeStep,
        mode = 'number',
        steps,
        orientation,
        direction = 'horizontal',
        children,
        ...restProps
    } = props;

    const prefixCls = 'paraui-stepper';

    const icons = {
        finish: IconsMap['done'],
        error: IconsMap['done'],
    };

    const stepIconRender = ({node, status,}: {
        node: React.ReactNode;
        index: number;
        status: string;
        title: string | React.ReactNode;
        description: string | React.ReactNode;
    }) => {
        if (status === 'finish') {
            return React.cloneElement((node as React.ReactElement), {}, IconsMap['done']);
        }
        return node;
    };

    //渲染Step
    const renderStep = () => {
        if (!steps?.length) return children;
        return steps.map((item: StepItem, index: number) => {
            let label: React.ReactNode = '';
            let icon: React.ReactNode = null;
            if (mode === 'number') {
                label = item;
                icon = IconsMap[index];
            } else if (typeof item === 'object') {
                label = item.label;
                icon = item.icon;
            }
            return <Stepper.Step title={label} icon={icon} key={index}/>
        });
    };

    return (
        <RcSteps
            current={activeStep ?? current}
            icons={icons}
            {...restProps}
            direction={orientation ?? direction}
            stepIcon={stepIconRender}
            prefixCls={prefixCls}
        >
            {renderStep()}
        </RcSteps>
    );
};

Stepper.Step = RcSteps.Step;

export default Stepper;
