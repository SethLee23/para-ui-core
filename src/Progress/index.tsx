/**
 * @author jill
 * @date 2022/3/10 18:25
 * @description 进度条
 */
import React, { FunctionComponent } from 'react';
import { Circle } from 'rc-progress';
import CheckCircleF from '@para-ui/icons/CheckCircleF';
import CloseCircleF from '@para-ui/icons/CloseCircleF';
import Check from '@para-ui/icons/Check';
import Close from '@para-ui/icons/Close';
import Steps from './Steps';
import Line from './Line';
import { validProgress } from './utils';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';

import './index.scss';

/** 进度条类型 **/
enum ProgressTypes {
    'line',
    'circle',
    'dashboard'
}

export type ProgressType = typeof ProgressTypes[number];

/** 进度条状态 **/
enum ProgressStatuses {
    'normal',
    'exception',
    'active',
    'success'
}

/** 渐变进度条入参格式 两种 **/
export type StringGradients = { [percentage: string]: string };
type FromToGradients = { from: string; to: string };
type ColorStringGradients = [string, StringGradients];
export type ProgressGradient = { direction?: string } & (StringGradients | FromToGradients);
/** 进度条渐变方向 **/
export type DirectionType = 'ltr' | 'rtl' | undefined;

/** 成功的进度条的配置 **/
export interface SuccessProps {
    /** 进度条值 **/
    percent: number;
    /** 进度条颜色 **/
    strokeColor?: string;
}

export interface ProgressProps {
    /** 自定义样式名 **/
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 类型，可选 line circle dashboard **/
    type?: ProgressType;
    /** 百分比 **/
    percent?: number | number[];
    /** 内容的模板函数 **/
    format?: (percent?: number | number[], successPercent?: number) => React.ReactNode;
    /** 状态，可选：success exception normal active(仅限 line) **/
    status?: typeof ProgressStatuses[number];
    /** 是否显示进度数值或状态图标 **/
    showInfo?: boolean;
    /** 进度条线的宽度，单位 px **/
    strokeWidth?: number;
    /** 进度条的样式 **/
    strokeLinecap?: 'butt' | 'square' | 'round';
    /** 进度条的色彩 **/
    strokeColor?: string | ({ direction?: string } & (StringGradients | FromToGradients | ColorStringGradients));
    /** 未完成的分段的颜色 **/
    trailColor?: string;
    /** 圆形进度条画布宽度，单位 px **/
    width?: number;
    /** 成功进度条相关配置 **/
    success?: SuccessProps;
    /** 仪表盘进度条缺口角度，可取值 0 ~ 295 **/
    gapDegree?: number;
    /** 仪表盘进度条缺口位置 **/
    gapPosition?: 'top' | 'bottom' | 'left' | 'right';
    /** 进度条总共步数 **/
    steps?: number;
    /** 渐变颜色的方向 **/
    direction?: DirectionType;
    children?: React.ReactNode;
}

/** 每个类型对应的进度条默认颜色 **/
const strokeColorMap: Record<typeof ProgressStatuses[number], string> = {
    success: 'rgba(19, 191, 76, 1)',
    exception: 'rgba(244, 66, 66, 1)',
    normal: 'rgba(46, 101, 230, 1)',
    active: 'rgba(46, 101, 230,  1)'
};

export const Progress: FunctionComponent<ProgressProps> = (props: ProgressProps) => {
    const {
        type = 'line',
        className,
        style,
        children,
        status,
        width = 132,
        showInfo = true,
        format,
        success,
        percent = 0,
        steps,
        direction,
        strokeColor,
        gapDegree = 75,
        ...otherProps
    } = props;

    /**
     * 处理class
     * @return {string}
     */
    const classString = (): string => {
        let str: string = `${$prefixCls}-progress ${$prefixCls}-progress-${type || 'default'}`;
        // 添加成功状态的class
        if (isSuccessStatus) str += ` ${$prefixCls}-progress-success-status`;
        // 添加错误状态下的class
        if (status === 'exception') str += ` ${$prefixCls}-progress-exception-status`;
        // 添加active状态下的class
        if (status === 'active') str += ` ${$prefixCls}-progress-active-status`;
        if (className) str += ` ${className}`;
        return str;
    };

    /**
     * 处理进度条颜色
     * @return {string}
     */
    const strokeColorVal = (): any => {
        // 如果传了成功进度条的配置
        if (strokeColor) return strokeColor;
        if (success && success.percent < percent) {
            return [success.strokeColor || strokeColorMap['success'], strokeColorMap['normal']];
        }
        return isSuccessStatus ? strokeColorMap['success'] : strokeColorMap[status || 'normal'];
    };

    /**
     * 处理进度条的值
     * @return {string}
     */
    const renderPercent = (): number | number[] => {
        if (success && success.percent < percent && typeof percent === 'number') {
            return [success.percent, percent - success.percent];
        }
        return percent;
    };

    /** 标记是不是成功状态 **/
    const isSuccessStatus = (percent && percent === 100 && !status) || status === 'success';

    /** style值 **/
    const renderStyle = type === 'circle' || type === 'dashboard' ? { width: width, height: width } : {};

    /**
     * 处理描述信息
     * @return {string | ReactNode}
     */
    const renderLabel = () => {
        if (format) return format(percent);
        if (isSuccessStatus)
            return type === 'circle' ? <Check className="success" /> : <CheckCircleF className="success" />;
        if (status === 'exception')
            return type === 'circle' ? <Close className="error" /> : <CloseCircleF className="error" />;
        return `${validProgress(percent)}%`;
    };

    /** 默认进度条  **/
    const renderLineProgress = steps ? (
        <Steps
            steps={steps}
            strokeColor={strokeColorVal()}
            percent={renderPercent()}
            {...otherProps}
        >
            {showInfo && <div className="progress-text">{renderLabel()}</div>}
        </Steps>
    ) : (
        <Line
            strokeColor={strokeColorVal()}
            percent={renderPercent()}
            direction={direction}
            {...otherProps}
        >
            {' '}
        </Line>
    );

    /** 圆形进度条 **/
    const renderCircleProgress = (
        <Circle
            strokeWidth={6}
            trailWidth={6}
            strokeColor={strokeColorVal()}
            percent={renderPercent()}
            prefixCls={`${$rcPrefixCls}-progress`}
            trailColor={'rgba(234,236,241,1)'}
            {...otherProps}
        />
    );

    /** 仪表盘 **/
    const renderDashboardProgress = (
        <Circle
            strokeWidth={6}
            trailWidth={6}
            gapPosition="bottom"
            gapDegree={gapDegree}
            strokeColor={strokeColorVal()}
            percent={renderPercent()}
            trailColor={'rgba(234,236,241,1)'}
            {...otherProps}
        />
    );

    return (
        <div
            className={classString()}
            style={style}
        >
            <div className="progress-outer">
                <div
                    className="progress-inner"
                    style={renderStyle}
                >
                    {type === 'dashboard'
                        ? renderDashboardProgress
                        : type === 'circle'
                        ? renderCircleProgress
                        : renderLineProgress}
                </div>
                {showInfo && !steps && <div className="progress-text">{renderLabel()}</div>}
            </div>
        </div>
    );
};

export default Progress;
