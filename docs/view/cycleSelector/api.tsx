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
        name: 'value',
        desc: '值',
        type: 'CycleSelectorValueProps'
    },
    {
        name: 'onChange',
        desc: '改变值',
        type: '(val: CycleSelectorValueProps) => void'
    },
];
export default apiData;
