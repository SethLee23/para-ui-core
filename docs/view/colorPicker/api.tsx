/**
 * @author Hanz
 * @date 2022/2/10 下午4:38
 * @description colorPicker api
 */
import {RowsData} from '../../components/apiTable';

const apiData: RowsData = [
    {
        name: 'className',
        desc: '类名',
        type: 'string'
    },
    {
        name: 'color',
        desc: '控制颜色选择器上的活动颜色',
        type: `string | HSLColor | RGBColor`
    },
    {
        name: 'onChange',
        desc: '颜色变化时回调',
        type: '(color: ColorResult, event: React.ChangeEvent<HTMLInputElement>) => void'
    },
    {
        name: 'onChangeComplete',
        desc: '颜色变化完成时回调',
        type: '(color: ColorResult, event: React.ChangeEvent<HTMLInputElement>) => void'
    },
    {
        name: 'clear',
        desc: '清除按钮，SketchPicker下有效',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'onClear',
        desc: '清除按钮回调',
        type: '() => void',
    },
];
export default apiData;
