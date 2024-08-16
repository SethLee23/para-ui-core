/*
 * @Author: ygj
 * @Date: 2024-04-07 14:56:01
 * @LastEditTime: 2024-04-09 16:02:19
 * @LastEditors: ygj
 * @Description: 下拉级联菜单
 * @FilePath: /para-ui-core/docs/view/popMenu/index.tsx
 */
import React, { FC } from 'react';
import Button from 'src/Button';
import PopMenu from 'src/PopMenu';
import CodeBox from '../../components/codeBox';
import Title from '../../components/title';
import './index.scss';
import {
    basicPopMenu,
    customRenderPopMenu,
    customStylePopMenu,
    groupPopMenu,
    leftRightPopMenu,
    recordPathPopMenu
} from './codeString';
import APITable from '../../components/apiTable';
import apiData, { apiItemData } from './api';

interface ParaPopMenuProps {}

const ParaPopMenu: FC<ParaPopMenuProps> = props => {
    return (
        <div className={'paraui-popover-menu-demo'}>
            <Title name={'下拉级联菜单'}>代码演示</Title>
            <CodeBox
                components={{ Button, PopMenu }}
                code={basicPopMenu}
                title={'基本'}
                description={'简单的用法。帮助提示,禁用'}
            ></CodeBox>
            <CodeBox
                components={{ Button, PopMenu }}
                code={leftRightPopMenu}
                title={'展开方向'}
                description={'左右展开方向。'}
            ></CodeBox>
            <CodeBox
                components={{ Button, PopMenu }}
                code={customStylePopMenu}
                title={'自定义样式'}
                description={'自定义菜单样式。支持className,style。'}
            ></CodeBox>
            <CodeBox
                components={{ Button, PopMenu }}
                code={customRenderPopMenu}
                title={'自定义菜单项渲染'}
                description={'使用render自定义菜单项渲染。'}
            ></CodeBox>
            <CodeBox
                components={{ Button, PopMenu }}
                code={recordPathPopMenu}
                title={'记录点击路径'}
                description={'使用value,onChange记录点击路径。'}
            ></CodeBox>

            <CodeBox
                components={{ Button, PopMenu }}
                code={groupPopMenu}
                title={'分组'}
                description={'使用分组格式{list:[]}传值'}
            ></CodeBox>
            <APITable
                data={apiItemData}
                subTitle={'PopMenuListItemProps'}
            />
            <APITable
                data={apiData}
                showApi={false}
                subTitle={'PopMenuProps'}
            />
        </div>
    );
};

export default ParaPopMenu;
