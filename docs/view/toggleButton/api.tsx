/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description toggleButton api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'value',
        desc: '按钮选中的值',
        type: 'any'
    },
    {
        name: 'selected',
        desc: '按钮是否选中',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'disabled',
        desc: '不可用状态',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'style',
        desc: 'css样式',
        type: 'CSSProperties'
    },
    {
        name: 'onClick',
        desc: '点击时回调，',
        type: '(event: React.MouseEvent, value: any) => void'
    },
    {
        name: 'ToggleButtonGroup',
        desc: '切换按钮组，用法见上述demo',
        type: 'FunctionComponent'
    }
];
export default apiData;
