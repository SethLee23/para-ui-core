/**
 * @author Hanz
 * @date 2021/8/4 上午11:26
 * @description 步骤条
 */
import React, {FunctionComponent, ReactNode} from 'react';
import {
    Stepper as MuiStepper,
    Step,
    StepLabel,
    StepConnector,
    StepperProps as MuiStepperProps,
    StepIconProps as MuiStepIconProps
} from "@material-ui/core";
import clsx from "clsx";
import Icons from './icons';
import './index.scss';

//step item
type StepItem = string | { label: string, icon: ReactNode };

//接口
export interface StepperProps extends Omit<MuiStepperProps, 'children' | 'connector' | 'nonLinear'> {
    /**
     * 模式
     * 数字或图标
     */
    mode?: 'number' | 'icon';
    /**
     * 当前步骤
     */
    activeStep?: number;
    /**
     * 步骤条水平或垂直
     */
    orientation?: 'horizontal' | 'vertical';
    /**
     * 标签位置 下方或右侧
     */
    alternativeLabel?: boolean;
    /**
     * 步骤条数据
     * number : Array<string>
     * icon : Array<{ label: string, icon: ReactNode }>
     */
    steps?: Array<StepItem>;
}

//step icon props
type StepIconProps = MuiStepIconProps & {
    mode: 'number' | 'icon';
    iconComp: ReactNode;
    index: number;
};

//step icon component
function ColorStepIcon(props: StepIconProps) {
    const {active, completed, mode, icon, iconComp, index} = props;
    //step icon
    const getIcon = () => {
        if (completed) return Icons['done']; //完成图标
        if (mode === 'number') { //mode:number
            return Icons[String(icon)];
        } else if (mode === 'icon') { //mode:icon
            return iconComp || Icons['done'];
        }
    };
    return (
        <div className={clsx('paraui-stepper-step-icon', {
            'paraui-stepper-step-icon--active': active,
            'paraui-stepper-step-icon--completed': completed,
            'paraui-stepper-step-icon--one': mode === 'number' && index === 0 && active
        })}
        >
            {getIcon()}
        </div>
    );
}

//步骤条
export const Stepper: FunctionComponent<StepperProps> = (props: StepperProps) => {
    const {
        activeStep = 0,
        mode = 'number',
        steps = [],
        alternativeLabel = true,
        orientation = 'horizontal',
        className,
        ...restProps
    } = props;

    //生成图标组件
    const generateIcon = (item: { label?: string; icon?: ReactNode }, index: number) => {
        return React.forwardRef((props: any, ref) =>
            <ColorStepIcon mode={mode} iconComp={item.icon} index={index} {...props} ref={ref}/>
        );
    };
    //渲染Step
    const renderStep = () => {
        if (!steps?.length) return null;
        return steps.map((item: StepItem, index: number) => {
            let label: string = '';
            let _item: { label?: string; icon?: ReactNode } = {};
            if (mode === 'number') {
                label = item as string;
                _item.label = label;
            } else if (typeof item === 'object') {
                label = item.label || '';
                _item = {...item};
            }
            return (
                <Step key={index} className={clsx(activeStep === index && 'paraui-stepper-step')}>
                    <StepLabel
                        StepIconComponent={generateIcon(_item, index)}
                        classes={{
                            label: 'paraui-stepper-step-label',
                            active: 'paraui-stepper-step-label--active',
                            completed: 'paraui-stepper-step-label--completed'
                        }}
                    >
                        {label}
                    </StepLabel>
                </Step>
            );
        });
    };

    return (
        <MuiStepper className={clsx('paraui-stepper', className)}
                    activeStep={activeStep}
                    alternativeLabel={alternativeLabel}
                    orientation={orientation}
                    {...restProps}
                    connector={<StepConnector classes={{
                        root: 'paraui-stepper-connector',
                        active: 'paraui-stepper-connector--active',
                        completed: 'paraui-stepper-connector--completed'
                    }}
                    />}>
            {renderStep()}
        </MuiStepper>
    );
};
export default Stepper;
