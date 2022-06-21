/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'CSSProperties'
    },
    {
        name: 'placement',
        desc: '定位方向',
        type: 'top-start | bottom-end | bottom-start | bottom | left-end | left-start | left | right-end | right-start | right | top-end | top',
        default: 'bottom-start'
    },
    {
        name: 'key',
        desc: 'listItem索引下标',
        type: 'string',
        default: 'key'
    },
    {
        name: 'size',
        desc: '大小',
        type: '\'small\' | \'medium\' | \'large\'',
        default: 'small'
    },
    {
        name: 'list',
        desc: '按钮列表配置',
        type: 'OperateBtnListProps[]'
    },
    {
        name: 'loadingMapping',
        desc: '加载对象映射,true加载中,false正常状态',
        type: '{[name: string]: true | false}'
    },
    {
        name: 'showNum',
        desc: '显示几个, 多余的放到更多里面',
        type: 'number',
        default: '3'
    },
    {
        name: 'popoverClassName',
        desc: '下拉框样式',
        type: 'string'
    },
    {
        name: 'clickCloseMore',
        desc: '点击是否关闭更多',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'onClick',
        desc: '点击事件, 如果listItem里面存在onClick事件,则不触发改事件, Promise返回false,表示结束loading',
        type: '(item: OperateBtnListProps, e: any) => void | Promise<boolean | any>'
    },
];

export const apiDataItem: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'style',
        desc: 'style',
        type: 'CSSProperties'
    },
    {
        name: 'placement',
        desc: '定位方向',
        type: 'top-start | bottom-end | bottom-start | bottom | left-end | left-start | left | right-end | right-start | right | top-end | top',
        default: 'bottom-start'
    },
    {
        name: 'key',
        desc: '唯一值',
        type: 'string'
    },
    {
        name: 'label',
        desc: '显示名',
        type: 'React.ReactNode'
    },
    {
        name: 'toolTipTitle',
        desc: '鼠标移上去显示的内容',
        type: 'React.ReactNode'
    },
    {
        name: 'icon',
        desc: '图标',
        type: 'React.ReactNode'
    },
    {
        name: 'disabled',
        desc: '是否禁用',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'danger',
        desc: '设置危险按钮',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'onClick',
        desc: '点击事件, 如果listItem里面存在onClick事件,则不触发改事件,Promise返回false,表示结束loading',
        type: '(item: OperateBtnListProps, e: any) => void | Promise<boolean | any>'
    },
];

export default apiData;
