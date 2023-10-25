import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Search from 'src/Search';
import ButtonGroup from "src/ButtonGroup";
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSearch} from './codeString';
import apiData from './api';
import './index.scss';

const ParaSearch: FunctionComponent = () => {
    const [value, setValue] = useState<string>('');
    const [size, setSize] = useState<any>('large');

    const clickBtnSize = (item: any) => {
        setSize(item.value)
    }

    const change = (str: any) => {
        console.log(str)
        setValue(str)
    }

    return (
        <div className={'paraui-search-demo'}>
            <Title name={'搜索'}>代码演示</Title>
            <CodeBox
                code={basicSearch}
                title={'分离按钮'}
                components={{Search,ButtonGroup,useState}}
                description={'分离按钮。'}
            >
                <div style={{marginBottom: '20px'}}>
                    <ButtonGroup
                        mode={'text'}
                        onClick={clickBtnSize}
                        data={[
                            /*{
                                text: '小(small)',
                                value: 'small'
                            },*/
                            {
                                text: '中(medium)',
                                value: 'medium'
                            },
                            {
                                text: '大(large)',
                                value: 'large'
                            },
                        ]}
                    />
                </div>
                <Search
                    size={size}
                    value={value}
                    onChange={change}
                    placeholder="请输入搜索内容"
                />
                <br />
                <br />
                <Search
                    size={size}
                    value={value}
                    onChange={change}
                    placeholder="请输入搜索内容"
                    radius={true}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSearch;
