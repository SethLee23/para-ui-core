/**
 * @author jill
 * @date 2022/3/10 18:25
 * @description 进度条的步骤条
 */
import * as React from "react";
import {ProgressProps} from "./index";

interface StepsProps extends ProgressProps {
    /** 一共有多少步 **/
    steps: number;
    /** 进度条高亮部分颜色配置 **/
    strokeColor?: string;
    /** 进度条轨道部分颜色配置 **/
    trailColor?: string;
}

const Steps: React.FC<StepsProps> = props => {
    const {
        steps,
        percent = 0,
        strokeWidth = 8,
        strokeColor,
        trailColor,
        children
    } = props;

    /** 计算出应该高亮多少步 **/
    const current =  typeof percent === "number" ? Math.round(steps * (percent / 100)) : 1;

    const styledSteps = [];

    for (let i = 0; i < steps; i += 1) {
        styledSteps.push(
            <div
                key={i}
                className={i <= current - 1 ? "steps-item steps-item-active" : "steps-item"}
                style={{
                    backgroundColor: i <= current - 1 ? strokeColor : trailColor,
                    width: 14,
                    height: strokeWidth
                }}
            />
        );
    }

    return (
        <div className={`steps-outer`}>
            {styledSteps}
            {children}
        </div>
    );
};

export default Steps;
