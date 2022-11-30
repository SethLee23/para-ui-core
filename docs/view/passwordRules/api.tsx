/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description api
 */
import React from 'react';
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
        name: 'boxShadow',
        desc: '是否带有边框阴影',
        type: 'boolean',
        default: 'false'
    },
    {
        name: 'value',
        desc: '需要校验的值',
        type: 'string'
    },
    {
        name: 'config',
        desc: '配置',
        type: 'PasswordRulesConfigProps | PasswordRulesConfigProps[]'
    },
];

export const apiConfigData: RowsData = [
    {
        name: 'title',
        desc: '标题',
        type: 'ReactNode'
    },
    {
        name: 'type',
        desc: '渲染类型 图标 / 序列，默认图标',
        type: 'icon | order'
    },
    {
        name: 'list',
        desc: '规则列表',
        type: 'PasswordRulesConfigItemProps[]'
    }
];

export const apiConfigItemData: RowsData = [
    {
        name: 'label',
        desc: '文案',
        type: 'ReactNode'
    },
    {
        name: 'reg',
        desc: '正则 正则表达式',
        type: 'any'
    },
    {
        name: 'validator',
        desc: '自定义校验方法,item: 当前项配置,value: 校验值;返回值：boolean: 表示是否校验通过，true通过,ReactNode: 校验失败，当前显示的文本',
        type: '(item: PasswordRulesConfigItemProps, value: string) => boolean | ReactNode'
    },
]

export default apiData;
