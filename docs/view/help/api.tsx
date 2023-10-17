/**
 * @author Hanz
 * @date 2022/2/15 下午2:26
 * @description help api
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
        desc: 'help title,长度为0的字符串不显示',
        type: `ReactNode`
    },
    {
        name: 'arrow',
        desc: '是否显示箭头',
        type: 'boolean',
        default: 'false'
    },
    // {
    //     name: 'interactive',
    //     desc: '使工具提示具有交互性，即当用户在 leaveDelay 过期之前将鼠标悬停在工具提示上时不会关闭，',
    //     type: 'boolean',
    //     default: 'false'
    // },
    // {
    //     name: 'leaveDelay',
    //     desc: '在隐藏工具提示之前等待的毫秒数',
    //     type: 'ReactNode'
    // },
    {
        name: 'placement',
        desc: 'tooltip位置',
        type: `'bottom-end'
                    | 'bottom-start'
                    | 'bottom'
                    | 'left-end'
                    | 'left-start'
                    | 'left'
                    | 'right-end'
                    | 'right-start'
                    | 'right'
                    | 'top-end'
                    | 'top-start'
                    | 'top'`
    }
];
export default apiData;
