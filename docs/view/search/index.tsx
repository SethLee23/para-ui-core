import React, {FunctionComponent, useState} from 'react';
import SearchIcon from '@para-ui/icons/Search';
import CodeBox from '../../components/codeBox';
import Search from 'src/Search';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSearch} from './codeString';
import apiData from './api';
import './index.scss';

const ParaSearch: FunctionComponent = () => {
    const [value, setValue] = useState<string>('');

    const change = (str: any) => {
        console.log(str)
        setValue(str)
    }

    // 点击搜索按钮
    const onClickRightIcon = () => {
        console.log('onClickRightIcon', value)
    }

    const onClickBtn = (val: string) => {
        console.log('onClickBtn', val)
    }

    return (
        <div className={'paraui-search-demo'}>
            <Title name={'搜索'}>代码演示</Title>
            <CodeBox
                code={basicSearch}
                title={'分离按钮'}
                description={'分离按钮。'}
            >
                <Search
                    value={value}
                    onChange={change}
                    placeholder="请输入搜索内容"
                    onClickRightIcon={onClickRightIcon}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <CodeBox
                code={basicSearch}
                title={'内置按钮'}
                description={'内置按钮。'}
            >
                <Search
                    btnType="inside"
                    value={value}
                    onChange={change}
                    placeholder="请输入搜索内容"
                    btnText="搜索"
                    onClickRightIcon={onClickRightIcon}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <CodeBox
                code={basicSearch}
                title={'无按钮文字'}
                description={'无按钮文字。'}
            >
                <Search
                    btnType="inside"
                    value={value}
                    onChange={change}
                    placeholder="请输入搜索内容"
                    onClickRightIcon={onClickRightIcon}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <CodeBox
                code={basicSearch}
                title={'不带按钮'}
                description={'不带按钮。'}
            >
                <Search
                    showBtn={false}
                    btnType="inside"
                    value={value}
                    onChange={change}
                    placeholder="请输入搜索内容"
                    onClickRightIcon={onClickRightIcon}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <CodeBox
                code={basicSearch}
                title={'自定义输入框图标'}
                description={'自定义输入框图标。'}
            >
                <Search
                    showBtn={false}
                    rightIcon={<SearchIcon/>}
                    btnType="inside"
                    value={value}
                    onChange={change}
                    placeholder="请输入搜索内容"
                    onClickRightIcon={onClickRightIcon}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSearch;
