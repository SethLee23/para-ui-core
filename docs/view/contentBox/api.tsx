import { RowsData } from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: 'class样式名',
        type: 'string'
    },
    {
        name: 'scrollClassName',
        desc: '滚动容器的class样式名',
        type: 'string'
    },
    {
        name: 'scrollStyle',
        desc: '滚动容器的样式',
        type: 'CSSProperties'
    },
    {
        name: 'style',
        desc: '自定义样式',
        type: 'CSSProperties'
    },
    {
        name: 'loading',
        desc: '是否正在加载',
        type: 'boolean'
    },
    {
        name: 'loadingProps',
        desc: 'loading组件的属性',
        type: 'LoadingProps'
    },
    {
        name: 'loadingOverlay',
        desc: 'loading是否显示在内容上方',
        type: 'boolean'
    },
    {
        name: 'empty',
        desc: '是否为空',
        type: 'boolean'
    },
    {
        name: 'scroll',
        desc: '是否支持滚动',
        type: 'boolean'
    },
    {
        name: 'emptyProps',
        desc: 'empty组件的属性',
        type: 'EmptyProps'
    },
    {
        name: 'children',
        desc: '子组件',
        type: 'ReactNode'
    },
    {
        name: 'loadingComponent',
        desc: '自定义加载组件',
        type: 'ReactNode'
    },
    {
        name: 'emptyComponent',
        desc: '自定义空组件',
        type: 'ReactNode'
    }
];
export default apiData;
