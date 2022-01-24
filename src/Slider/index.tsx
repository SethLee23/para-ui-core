/**
 * @author linhd
 * @date 2021/8/13 10:57
 * @description 韩振
 */
import React, {FunctionComponent} from 'react';
import RcSlider, {Range as RcRange, Handle as RcHandle, SliderTooltip} from 'rc-slider';
import {
    SliderSingleProps,
    SliderRangeProps,
    HandleGeneratorFn,
    HandleGeneratorInfo,
    TooltipPlacement
} from './interface';
import './index.scss';

//handle visible type
export type Visibles = { [index: number]: boolean };

//slider 滑块
export const Slider: FunctionComponent<SliderSingleProps | SliderRangeProps> = (props: SliderSingleProps | SliderRangeProps) => {
    const {range, step, ...restProps} = props;
    const prefixCls = 'paraui-slider';
    const tooltipPrefixCls = 'paraui-slider-tooltip';
    let draggableTrack: boolean | undefined;
    if (typeof range === 'object') {
        draggableTrack = range.draggableTrack;
    }
    const [visibles, setVisibles] = React.useState<Visibles>({}); //handle 是否显示

    //切换tooltip 是否显示
    const toggleTooltipVisible = (index: number, visible: boolean) => {
        setVisibles((prev: Visibles) => ({...prev, [index]: visible}));
    };

    //获得tooltip 显示位置
    const getTooltipPlacement = (tooltipPlacement?: TooltipPlacement, vertical?: boolean) => {
        if (tooltipPlacement) {
            return tooltipPlacement;
        }
        if (!vertical) {
            return 'top';
        }
        return 'right';
    };

    //提示格式化
    const tipFormatterFn = (value?: number) => {
        return typeof value === 'number' ? value.toString() : '';
    };

    //handle with tooltip
    const handleWithTooltip: HandleGeneratorFn = (config) => {
        const {tooltipPrefixCls, info: {value, index, dragging, ...restProps}} = config;
        const {
            tipFormatter = tipFormatterFn,
            tooltipVisible,
            tooltipPlacement,
            getTooltipPopupContainer = (triggerNode: any) => triggerNode,
            vertical
        } = props;
        const isTipFormatter = tipFormatter ? visibles[index] || dragging : false;
        const visible = tooltipVisible || (tooltipVisible === undefined && isTipFormatter);

        return (
            <SliderTooltip
                prefixCls={tooltipPrefixCls}
                overlay={tipFormatter ? tipFormatter(value) : ''}
                visible={visible}
                placement={getTooltipPlacement(tooltipPlacement, vertical)}
                key={index}
                getTooltipContainer={getTooltipPopupContainer}
                destroyTooltipOnHide={true}
            >
                <RcHandle
                    {...restProps}
                    value={value}
                    onMouseEnter={() => toggleTooltipVisible(index, true)}
                    onMouseLeave={() => toggleTooltipVisible(index, false)}
                />
            </SliderTooltip>
        );
    };

    if (range) { //范围slider
        return (
            <RcRange
                {...(restProps as SliderRangeProps)}
                step={step}
                pushable={(restProps as SliderRangeProps).pushable as boolean}
                draggableTrack={draggableTrack}
                handle={(info: HandleGeneratorInfo) =>
                    handleWithTooltip({
                        tooltipPrefixCls,
                        info
                    })
                }
                prefixCls={prefixCls}
            />
        );
    }

    return (
        <RcSlider
            {...(restProps as SliderSingleProps)}
            step={step}
            handle={(info: HandleGeneratorInfo) =>
                handleWithTooltip({tooltipPrefixCls, info})
            }
            prefixCls={prefixCls}
        />
    );
};

export type {SliderSingleProps, SliderRangeProps};
export default Slider;
