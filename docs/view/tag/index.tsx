import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tag, {TagGroup} from 'src/Tag';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicTag, tagWithIcon, tagClosable, presetTag, customColor, tagGroupCode} from './codeString';
import apiData, {tagGroupApiData} from './api';
import Accelerate from "@para-ui/icons/Accelerate";
import './index.scss';

//tags
const ParaTag: FunctionComponent = () => {

    const tagData = [
        {
            value: '1',
            label: 'tag1',
            closable: true,
            onClose: (e: any) => {
                console.log(e)
            }
        },
        {
            value: '2',
            label: 'tag2'
        }
    ];

    const tagDataStr = ['a', 'b', 'c'];

    const handleClose = (e: React.MouseEvent) => {
        console.log('Clicked close', e);
    };
    const handleChange = (data: unknown, value: string[]) => {
        console.log('onChange:::', data, value);
    };

    return (
        <div className={'paraui-tag-demo'}>
            <Title name={'标签'}>代码演示</Title>
            <CodeBox code={basicTag} title={'基本'} description={'最简单的用法。'}>
                <Tag>Tag</Tag>
            </CodeBox>
            <CodeBox code={tagWithIcon} title={'带有图标'} description={'带有图标的标签。'}>
                <Tag icon={<Accelerate/>}>带图标</Tag>
            </CodeBox>
            <CodeBox code={tagClosable} title={'可关闭'} description={'可关闭的标签。'}>
                <Tag closable onClose={handleClose} icon={<Accelerate/>}>
                    可关闭
                </Tag>
            </CodeBox>
            <CodeBox code={presetTag} title={'预设'} description={'提供一些预设标签。'}>
                <Tag color={'red'}>
                    red
                </Tag>
                <Tag color={'blue'}>
                    blue
                </Tag>
                <Tag color={'green'}>
                    green
                </Tag>
                <Tag color={'yellow'}>
                    yellow
                </Tag>
            </CodeBox>
            <CodeBox code={customColor} title={'自定义颜色'} description={'可以自定义字体颜色。'}>
                <Tag color={'#3666d6'}>
                    #3666d6
                </Tag>
            </CodeBox>
            <CodeBox code={tagGroupCode} title={'标签组'} description={'提供方便使用的标签组'}>
                <TagGroup data={tagData}
                          onChange={handleChange}
                          increased
                          increasedTag={{text: ''}}
                />
                <br/>
                <TagGroup data={tagDataStr}
                          onChange={handleChange}
                          increased
                          increasedTag={{text: '请输入'}}
                          defaultInputValue={'/'}
                />
            </CodeBox>
            <APITable data={apiData} subTitle={'Tag props'}/>
            <APITable data={tagGroupApiData} showApi={false} subTitle={'TagGroup props'}/>
        </div>
    );
};

export default ParaTag;
