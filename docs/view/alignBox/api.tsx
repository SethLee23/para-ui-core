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
        name: 'alignType',
        desc: '对齐方式',
        type: 'vertical | flex',
        default: 'vertical'
    },
    {
        name: 'children',
        desc: '内容',
        type: 'ReactNode'
    },
];
export default apiData;
