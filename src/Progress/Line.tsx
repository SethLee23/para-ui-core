/**
 * @author jill
 * @date 2022/3/10 18:25
 * @description 线性进度条
 */
import * as React from 'react';
import { ProgressProps, StringGradients, DirectionType } from './index';
import { validProgress } from './utils';

interface LineProps extends ProgressProps {
    direction?: DirectionType;
    children: React.ReactNode;
}

/**
 * 转换 百分比 到 样式格式
 * {
 *     "0%": "#afc163",
 *     "75%": "#009900",
 *     "50%": "green", // ====> '#afc163 0%, #66FF00 25%, #00CC00 50%, #009900 75%, #ffffff 100%'
 *     "25%": "#66FF00",
 *     "100%": "#ffffff"
 *   }
 * @param gradients 渐变的参数
 * @return {string} 样式值
 */
export const sortGradient = (gradients: StringGradients) => {
    let tempArr: any[] = [];
    Object.keys(gradients).forEach(key => {
        // 拿到百分比的数字
        const formattedKey = parseFloat(key.replace(/%/g, ''));
        // 进行序列化
        if (!isNaN(formattedKey)) {
            tempArr.push({
                key: formattedKey,
                value: gradients[key]
            });
        }
    });
    // 排序 从小到大
    tempArr = tempArr.sort((a, b) => a.key - b.key);
    return tempArr.map(({ key, value }) => `${value} ${key}%`).join(', ');
};

/**
 * 转换传进来 渐变的参数 为css样式
 * {
 *     "0%": "#afc163",
 *     "25%": "#66FF00",
 *     "50%": "#00CC00", // ====>  linear-gradient(to right, #afc163 0%, #66FF00 25%,
 *     "75%": "#009900", //        #00CC00 50%, #009900 75%, #ffffff 100%)
 *     "100%": "#ffffff"
 *   }
 *
 *   {
 *     "from": "#afc163",
 *     "to": "#66FF00",// ====>  linear-gradient(to right, #afc163, #66FF00)
 *   }
 *
 * @param {string} strokeColor 颜色值
 * @return   返回 backgroundImage 的样式值
 */
export const handleGradient = (strokeColor: any, directionConfig: DirectionType) => {
    const {
        from = '#3D66F8',
        to = '#4F93F0',
        direction = directionConfig === 'rtl' ? 'to left' : 'to right',
        ...rest
    } = strokeColor;
    // 剩余参数有值说明除了from to direction 还传了 另外的参数
    if (Object.keys(rest).length !== 0) {
        const sortedGradients = sortGradient(rest as StringGradients);
        return { backgroundImage: `linear-gradient(${direction}, ${sortedGradients})` };
    }
    return { backgroundImage: `linear-gradient(${direction}, ${from}, ${to})` };
};

const Line: React.FC<LineProps> = props => {
    const { direction: directionConfig, percent, strokeWidth, strokeColor, strokeLinecap, trailColor } = props;

    /** 进度条高亮部分的颜色样式  **/
    const backgroundProps =
        strokeColor && typeof strokeColor !== 'string'
            ? handleGradient(strokeColor, directionConfig)
            : {
                  background: strokeColor
              };

    /** 进度条轨道部分的颜色样式 **/
    const trailStyle = trailColor
        ? {
              backgroundColor: trailColor
          }
        : undefined;

    /** 进度条百分比的样式 **/
    const percentStyle = {
        width: `${validProgress(percent)}%`,
        height: strokeWidth || 8,
        borderRadius: strokeLinecap === 'square' ? 0 : '',
        ...backgroundProps
    } as React.CSSProperties;

    return (
        <div
            className={`trail-bar`}
            style={trailStyle}
        >
            <div
                className={`active-bar`}
                style={percentStyle}
            />
        </div>
    );
};

export default Line;
