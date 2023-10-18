/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description drawer api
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
        name: 'title',
        desc: '标题',
        type: 'React.ReactNode'
    },
    {
        name: 'extra',
        desc: '抽屉右上角的操作区域',
        type: 'React.ReactNode'
    },
    {
        name: 'showExtra',
        desc: '是否显示抽屉右上角的操作区域',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'footer',
        desc: '抽屉底部区域',
        type: 'React.ReactNode',
    },
    {
        name: 'style',
        desc: '样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'open',
        desc: 'Drawer是否可见',
        type: `boolean`,
        default: 'false'
    },
    {
        name: 'defaultOpen',
        desc: '默认显示Drawer',
        type: `boolean`,
        default: 'false'
    },
    {
        name: 'placement',
        desc: '抽屉的方向',
        type: `'left' | 'top' | 'right' | 'bottom'`,
        default: 'right'
    },
    {
        name: 'size',
        desc: '预设抽屉宽度',
        type: 'small | medium | large | auto',
        default: 'large'
    },
    {
        name: 'autoFocus',
        desc: '抽屉展开后是否将焦点切换至其 Dom 节点',
        type: `boolean`,
        default: 'true'
    },
    {
        name: 'contentWrapperStyle',
        desc: '可用于设置 Drawer 包裹内容部分的样式',
        type: 'CSSProperties'
    },
    {
        name: 'destroyOnClose',
        desc: '关闭时销毁 Drawer 里的子元素',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'forceRender',
        desc: '预渲染 Drawer 内元素',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'height',
        desc: '高度, 在 placement 为 top 或 bottom 时使用',
        type: 'string | number',
        default: '378'
    },
    {
        name: 'width',
        desc: '宽度, 在 placement 为 left 或 right 时使用',
        type: 'string | number',
        default: '378'
    },
    {
        name: 'resizable',
        desc: '可拖拽边线调整大小',
        type: 'boolean',
    },
    {
        name: 'resizeMinimum',
        desc: '拖拽最小尺寸，抽屉方向为纵向时表示最小高度，横向时表示最小宽度',
        type: 'number',
        default: '400'
    },
    {
        name: 'keyboard',
        desc: '是否支持键盘 esc 关闭',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'showMask',
        desc: '是否展示遮罩',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'maskClosable',
        desc: '点击蒙层是否允许关闭',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'maskStyle',
        desc: '遮罩样式',
        type: 'CSSProperties'
    },
    {
        name: 'wrapperClassName',
        desc: '最外层容器class',
        type: 'string'
    },
    {
        name: 'push',
        desc: '设置多层抽屉的推动行为',
        type: 'boolean | { distance: string | number }',
        default: '{ distance: 100 }'
    },
    {
        name: 'getContainer',
        desc: '指定 Drawer 挂载的 HTML 节点',
        type: 'string | HTMLElement | (() => HTMLElement)',
        default: 'body'
    },
    {
        name: 'afterVisibleChange',
        desc: '切换抽屉时动画结束后的回调',
        type: '(open: boolean) => void'
    },
    {
        name: 'onClose',
        desc: '关闭时回调',
        type: '(event: React.MouseEvent | React.KeyboardEvent) => void'
    },
    {
        name: 'onOk',
        desc: '确定回调',
        type: '() => void'
    },
    {
        name: 'onCancel',
        desc: '取消回调',
        type: '() => void'
    }
];
export default apiData;
