/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description Carousel api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'style',
        desc: '样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'autoplay',
        desc: '是否自动切换',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'adaptiveHeight',
        desc: '适应高度',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'dotPosition',
        desc: '面板指示点位置，可选 top bottom left right',
        type: 'string',
        default: 'bottom'
    },
    {
        name: 'dots',
        desc: '是否显示面板指示点，如果为 object 则同时可以指定 dotsClass',
        type: 'boolean | { className?: string }',
        default: 'true'
    },
    {
        name: 'easing',
        desc: '动画效果',
        type: 'string',
        default: 'linear'
    },
    {
        name: 'effect',
        desc: '动画效果函数',
        type: 'scrollx | fade',
        default: 'scrollx'
    },
    {
        name: 'arrows',
        desc: '是否显示箭头',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'prevArrow',
        desc: '自定义上一步箭头',
        type: 'ReactNode'
    },
    {
        name: 'nextArrow',
        desc: '自定义下一步箭头',
        type: 'ReactNode'
    },
    {
        name: 'autoplaySpeed',
        desc: '自动播放速度',
        type: 'number',
        default: '3000'
    },
    {
        name: 'centerMode',
        desc: '居中显示',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'centerPadding',
        desc: '居中内边距',
        type: 'string',
        default: '50px'
    },
    {
        name: 'centerPadding',
        desc: '居中内边距',
        type: 'string',
        default: '50px'
    },
    {
        name: 'focusOnSelect',
        desc: '点击时播放',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'infinite',
        desc: '无限循环',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'initialSlide',
        desc: '第一次幻灯片下标',
        type: 'number',
        default: '0'
    },
    {
        name: 'pauseOnDotsHover',
        desc: '悬停在点上，阻止自动播放',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'pauseOnFocus',
        desc: '聚焦时，阻止自动播放',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'pauseOnHover',
        desc: '悬停在轨道上，阻止自动播放',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'slidesToScroll',
        desc: '一次滚动多少次幻灯片',
        type: 'number',
        default: '1'
    },
    {
        name: 'slidesToShow',
        desc: '在一帧中显示多少次幻灯片',
        type: 'number',
        default: '1'
    },
    {
        name: 'swipeToSlide',
        desc: '拖动或滑动幻灯片',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'afterChange',
        desc: '切换面板的回调',
        type: 'function(current)'
    },
    {
        name: 'beforeChange',
        desc: '切换面板的回调',
        type: 'function(from, to)'
    },
    {
        name: 'onInit',
        desc: `幻灯片初始化时回调`,
        type: '()=>void'
    }
];
export default apiData;
