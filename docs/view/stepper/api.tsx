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
        name: 'mode',
        desc: '步骤条模式 数字或图标模式',
        type: 'number | icon',
        default: 'number'
    },
    {
        name: 'activeStep',
        desc: '当前选中步骤',
        type: 'number',
        default: '0'
    },
    {
        name: 'orientation',
        desc: '步骤条水平或垂直,【垂直暂不支持】',
        type: 'horizontal | vertical',
        default: 'horizontal'
    },
    {
        name: 'alternativeLabel',
        desc: '标签位置 下方或右侧',
        type: 'boolean',
        default: 'true'
    },
    {
        name: 'steps',
        desc: 'marks 不为空对象时有效，值为 true 时表示值为包含关系，false 表示并列',
        type: 'Array<string | { label: string, icon: ReactNode }>'
    }
];
export default apiData;
