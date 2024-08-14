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
        name: 'list',
        desc: '数据',
        type: 'AutoButtonItemProps[]'
    },
    {
        name: 'marginRight',
        desc: '右间距',
        type: 'string',
        default: '16px'
    },
    {
        name: 'moreProps',
        desc: '更多按钮',
        type: '{\n' +
            '        buttonType?: \'icon\';\n' +
            '        icon?: ReactNode;\n' +
            '        children?: ReactNode;\n' +
            '    }',
    },
    {
        name: 'morePlacement',
        desc: '位置',
        type: 'Placement',
        default: 'bottomLeft'
    },
    {
        name: 'moreMaxWidth',
        desc: '浮层最大宽',
        type: 'string',
        default: '500px'
    },
    {
        name: 'trigger',
        desc: '触发下拉的行为',
        type: '(\'click\' | \'hover\' | \'contextMenu\')[]',
        default: "['hover']"
    },
];
export default apiData;
