/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description stepper api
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
        name: 'current',
        desc: '当前选中步骤',
        type: 'number',
        default: '0'
    },
    {
        name: 'errorStep',
        desc: '发生err的步骤',
        type: 'number',
        default: '0'
    },
    {
        name: 'direction',
        desc: '指定步骤条方向',
        type: 'horizontal | vertical',
        default: 'horizontal'
    },
    {
        name: 'steps',
        desc: '步骤条数据可以为strins数组或者特定的对象数组',
        type: 'Array<string | { label: string, icon: ReactNode,description?: React.ReactNode}>'
    }
];
export default apiData;
