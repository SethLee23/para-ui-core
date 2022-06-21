import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import ButtonGroup from 'src/ButtonGroup';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {iconBtnGroup, splitBtnGroup, textBtnGroup, disabledGroup, btnGroupSize} from './codeString';
import apiData from './api';
import Search from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";
import './index.scss';

//按钮组
const ParaButtonGroup: FunctionComponent = () => {

    const handleClick = (data: any, evt: any) => {
        console.log('btn group click::::', data, evt);
    };
    return (
        <div className={'paraui-buttonGroup-demo'}>
            <Title name={'按钮组'}>代码演示</Title>
            <CodeBox code={iconBtnGroup} title={'基本'} description={'最基本用法的按钮组'}>
                <ButtonGroup showToolTip={true}
                             data={[
                                 {icon: <Search/>, text: '搜索'},
                                 {icon: <Off/>, text: '退出'},
                                 {icon: <Delete/>, text: '删除'}
                             ]}
                             onClick={handleClick}
                />
            </CodeBox>
            <CodeBox code={btnGroupSize} title={'按钮尺寸'} description={'按钮有大、中、小三种尺寸'}>
                <section className={'btn-size'}>
                    <ButtonGroup showToolTip={true}
                                 data={[
                                     {icon: <Search/>, text: '搜索'},
                                     {icon: <Off/>, text: '退出'},
                                     {icon: <Delete/>, text: '删除'}
                                 ]}
                                 onClick={handleClick}
                    />
                    <ButtonGroup showToolTip={true}
                                 data={[
                                     {icon: <Search/>, text: '搜索', size: 'medium'},
                                     {icon: <Off/>, text: '退出', size: 'medium'},
                                     {icon: <Delete/>, text: '删除', size: 'medium'}
                                 ]}
                                 onClick={handleClick}
                    />
                    <ButtonGroup showToolTip={true}
                                 data={[
                                     {icon: <Search/>, text: '搜索', size: 'small'},
                                     {icon: <Off/>, text: '退出', size: 'small'},
                                     {icon: <Delete/>, text: '删除', size: 'small'}
                                 ]}
                                 onClick={handleClick}
                    />
                </section>
            </CodeBox>
            <CodeBox code={splitBtnGroup} title={'按钮分离'} description={'按钮分离式的按钮组'}>
                <ButtonGroup mode={'iconSplit'}
                             showToolTip={true}
                             data={[
                                 {icon: <Search/>, text: '搜索'},
                                 {icon: <Off/>, text: '退出'},
                                 {icon: <Delete/>, text: '删除'}
                             ]}
                />
            </CodeBox>
            <CodeBox code={textBtnGroup} title={'文本'} description={'文字按钮组'}>
                <ButtonGroup mode={'text'}
                             data={[
                                 {icon: <Search/>, text: '搜索'},
                                 {icon: <Off/>, text: '退出'},
                                 {icon: <Delete/>, text: '删除'}
                             ]}
                />
            </CodeBox>
            <CodeBox code={disabledGroup} title={'不可用'} description={'添加 disabled 属性即可让按钮组处于不可用状态'}>
                <ButtonGroup disabled
                             data={[
                                 {icon: <Search/>, text: '搜索'},
                                 {icon: <Off/>, text: '退出'},
                                 {icon: <Delete/>, text: '删除'}
                             ]}
                />
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaButtonGroup;
