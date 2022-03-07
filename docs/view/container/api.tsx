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
        name: 'type',
        desc: '类型',
        type: 'tlrb | ltrb | trb | tlr',
        default: 'tlr'
    },
    {
        name: 'top',
        desc: '顶部容器',
        type: 'JSX.Element'
    },
    {
        name: 'topStyle',
        desc: '顶部容器样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'left',
        desc: '左侧容器',
        type: 'JSX.Element'
    },
    {
        name: 'leftStyle',
        desc: '左侧容器样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'right',
        desc: '右侧容器',
        type: 'JSX.Element'
    },
    {
        name: 'rightStyle',
        desc: '右侧容器样式',
        type: 'React.CSSProperties'
    },
    {
        name: 'bottom',
        desc: '底部容器',
        type: 'JSX.Element'
    },
    {
        name: 'bottomStyle',
        desc: '底部容器样式',
        type: 'React.CSSProperties'
    },
];
export default apiData;
