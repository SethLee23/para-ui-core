/**
 * @author Hanz
 * @date 2022/3/7 下午3:52
 * @description
 */
import React, { FunctionComponent } from 'react';
import RcSlider, { Range as RcRange, Handle as RcHandle, SliderTooltip } from 'rc-slider';
import {
    SliderSingleProps,
    SliderRangeProps,
    HandleGeneratorFn,
    HandleGeneratorInfo,
    TooltipPlacement
} from './interface';
import clsx from 'clsx';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import './index.scss';

//handle visible type
export type Visibles = { [index: number]: boolean };
const sliderPrefixCls = `${$prefixCls}-slider`;

//slider 滑块
export const Slider: FunctionComponent<SliderSingleProps | SliderRangeProps> = (
    props: SliderSingleProps | SliderRangeProps
) => {
    const { range, step, className, prefix = null, suffix = null, ...restProps } = props;

    const prefixCls = `${$rcPrefixCls}-slider`;
    const tooltipPrefixCls = `${$rcPrefixCls}-slider-tooltip`;
    let draggableTrack: boolean | undefined;
    if (typeof range === 'object') {
        draggableTrack = range.draggableTrack;
    }
    const [visibles, setVisibles] = React.useState<Visibles>({}); //是否显示

    //切换tooltip 是否显示
    const toggleTooltipVisible = (index: number, visible: boolean) => {
        setVisibles((prev: Visibles) => ({ ...prev, [index]: visible }));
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
    const handleWithTooltip: HandleGeneratorFn = config => {
        const {
            tooltipPrefixCls,
            info: { value, index, dragging, ...restProps }
        } = config;
        const {
            tipFormatter = tipFormatterFn,
            tooltipVisible = true,
            tooltipPlacement,
            getTooltipPopupContainer = (triggerNode: any) => triggerNode,
            vertical
        } = props;
        const isTipFormatter = tipFormatter ? visibles[index] || dragging : false;
        const visible = tooltipVisible || ([undefined, false].includes(tooltipVisible) && isTipFormatter);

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

    if (range) {
        //范围slider
        return (
            <RcRange
                {...(restProps as SliderRangeProps)}
                className={clsx(`${$prefixCls}-slider`, className)}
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
       <div  className={clsx(`${sliderPrefixCls}-wrapper`)}>
           {prefix && <span className={`${sliderPrefixCls}-prefix`}>{prefix}</span>}
           <RcSlider
               {...(restProps as SliderSingleProps)}
               className={clsx(`${sliderPrefixCls}`, className)}
               step={step}
               handle={(info: HandleGeneratorInfo) => handleWithTooltip({ tooltipPrefixCls, info })}
               prefixCls={prefixCls}
           />
           {suffix && <span className={`${sliderPrefixCls}-suffix`}>{suffix}</span>}
       </div>
    );
};

export type { SliderSingleProps, SliderRangeProps };
export default Slider;
