/**
 * @author Hanz
 * @date 2022/2/15 下午2:26
 * @description querying api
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
        name: 'size',
        desc: '大小',
        type: 'large | small',
        default: 'large'
    },
    {
        name: 'imageStyle',
        desc: '图片样式',
        type: 'React.CSSProperties',
    },
    {
        name: 'image',
        desc: '图片',
        type: 'ReactNode',
    },
    {
        name: 'description',
        desc: '描述',
        type: 'ReactNode'
    },
    {
        name: 'customQuerying',
        desc: '自定义节点',
        type: 'ReactNode'
    }
];
export default apiData;
