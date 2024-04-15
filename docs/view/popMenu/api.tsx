/*
 * @Author: ygj
 * @Date: 2024-04-09 15:47:29
 * @LastEditTime: 2024-04-09 16:46:19
 * @LastEditors: ygj
 * @Description:
 * @FilePath: /para-ui-core/docs/view/popMenu/api.tsx
 */
import { RowsData } from '../../components/apiTable';

export const apiItemData: RowsData = [
    {
        name: 'disabled',
        desc: '是否禁用菜单项',
        type: `boolean`
    },
    {
        name: 'disabledTip',
        desc: '禁用时的提示信息',
        type: `string`
    },
    {
        name: 'name',
        desc: '菜单项的唯一标识',
        type: `string`
    },
    {
        name: 'title',
        desc: '菜单项的标题',
        type: `string`
    },
    {
        name: 'help',
        desc: '菜单项的帮助提示信息',
        type: `string`
    },
    {
        name: 'render',
        desc: '自定义渲染菜单项',
        type: `(handle: IPopMenuHandler) => React.ReactElement`
    },
    {
        name: 'children',
        desc: '子菜单项',
        type: `PopMenuListItemProps[]`
    }
];

const apiData: RowsData = [
    {
        name: 'direction',
        desc: '菜单方向，可选值为左或右',
        type: `'left' | 'right'`
    },
    {
        name: 'data',
        desc: '菜单数据源',
        type: `TListItem[] | TGroupItem[]`
    },
    {
        name: 'menuClassName',
        desc: '菜单的className',
        type: `string`
    },
    {
        name: 'menuStyle',
        desc: '菜单的样式',
        type: `React.CSSProperties`
    },
    {
        name: 'contentClassName',
        desc: '子组件内容的className',
        type: `string`
    },
    {
        name: 'contentStyle',
        desc: '子组件内容的样式',
        type: `React.CSSProperties`
    },
    {
        name: 'value',
        desc: '当前选中的菜单项值',
        type: `TPopMenuValue`
    },
    {
        name: 'onChange',
        desc: '选中项变化时的回调',
        type: `(value: TPopMenuValue) => void`
    },
    {
        name: 'onClick',
        desc: '点击菜单项时的回调',
        type: `(name: string, item?: PopMenuListItemProps, path?: string[]) => void`
    }
];
export default apiData;
