import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import ButtonGroup from 'src/ButtonGroup';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import { iconBtnGroup, splitBtnGroup, textBtnGroup, disabledGroup, btnGroupSize, verticalGroup } from './codeString';
import apiData from './api';
import SearchIcon from '@para-ui/icons/Search';
import Off from '@para-ui/icons/Off';
import Delete from '@para-ui/icons/Delete';
import './index.scss';

//按钮组
const ParaButtonGroup: FunctionComponent = () => {
    const handleClick = (data: any, evt: any) => {
        console.log('btn group click::::', data, evt);
    };
    return (
        <div className={'paraui-buttonGroup-demo'}>
            <Title name={'按钮组'}>代码演示</Title>
            <CodeBox
                code={iconBtnGroup}
                title={'基本'}
                description={'最基本用法的按钮组'}
                components={{ ButtonGroup, SearchIcon, Off, Delete }}
            >
                <ButtonGroup
                    showToolTip={true}
                    data={[
                        { icon: <SearchIcon />, text: '搜索' },
                        { icon: <Off />, text: '退出' },
                        { icon: <Delete />, text: '删除' }
                    ]}
                    onClick={handleClick}
                />
            </CodeBox>
            <CodeBox
                components={{ ButtonGroup, SearchIcon, Off, Delete }}
                code={btnGroupSize}
                title={'按钮尺寸'}
                description={'按钮有大、中两种尺寸'}
            >
                <section className={'btn-size'}>
                    <ButtonGroup
                        showToolTip={true}
                        data={[
                            { icon: <SearchIcon />, text: '搜索' },
                            { icon: <Off />, text: '退出' },
                            { icon: <Delete />, text: '删除' }
                        ]}
                        onClick={handleClick}
                    />
                    <ButtonGroup
                        showToolTip={true}
                        data={[
                            { icon: <SearchIcon />, text: '搜索', size: 'medium' },
                            { icon: <Off />, text: '退出', size: 'medium' },
                            { icon: <Delete />, text: '删除', size: 'medium' }
                        ]}
                        onClick={handleClick}
                    />
                </section>
            </CodeBox>
            <CodeBox
                components={{ ButtonGroup, SearchIcon, Off, Delete }}
                code={splitBtnGroup}
                title={'按钮分离'}
                description={'按钮分离式的按钮组'}
            >
                <ButtonGroup
                    mode={'iconSplit'}
                    showToolTip={true}
                    data={[
                        { icon: <SearchIcon />, text: '搜索' },
                        { icon: <Off />, text: '退出' },
                        { icon: <Delete />, text: '删除' }
                    ]}
                />
            </CodeBox>
            <CodeBox
                components={{ ButtonGroup, SearchIcon, Off, Delete }}
                code={textBtnGroup}
                title={'文本'}
                description={'文字按钮组'}
            ></CodeBox>
            <CodeBox
                components={{ ButtonGroup, SearchIcon, Off, Delete }}
                code={disabledGroup}
                title={'不可用'}
                description={'添加 disabled 属性即可让按钮组处于不可用状态'}
            ></CodeBox>
            <CodeBox
                components={{ ButtonGroup, SearchIcon, Off, Delete }}
                code={verticalGroup}
                title={'竖排'}
                description={'竖排展示'}
            ></CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaButtonGroup;
