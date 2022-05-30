import React, {FunctionComponent, useState} from 'react';
import SearchIcon from '@para-ui/icons/Search';
import CodeBox from '../../components/codeBox';
import Search from 'src/Search';
import ButtonGroup from "src/ButtonGroup";
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicSearch, insideSearch, noBtnTextSearch, noBtnSearch, customSearch} from './codeString';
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

    // 点击右侧按钮
    const onClickRightIcon = () => {
        setValue('');
        console.log('onClickRightIcon', value)
    }

    // 点击右侧按钮
    const onClickRightIcon1 = () => {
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
                <div style={{marginBottom: '20px'}}>
                    <ButtonGroup
                        mode={'text'}
                        onClick={clickBtnSize}
                        data={[
                            {
                                text: '小(small)',
                                value: 'small'
                            },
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
                    btnText="搜索"
                    placeholder="请输入搜索内容"
                    onClickRightIcon={onClickRightIcon}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <CodeBox
                code={insideSearch}
                title={'内置按钮'}
                description={'内置按钮。'}
            >
                <Search
                    size={size}
                    btnType="inside"
                    onChange={change}
                    placeholder="请输入搜索内容"
                    btnText="搜索"
                    onClickRightIcon={onClickRightIcon1}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <CodeBox
                code={noBtnTextSearch}
                title={'无按钮文字'}
                description={'无按钮文字。'}
            >
                <Search
                    size={size}
                    btnType="inside"
                    onChange={change}
                    placeholder="请输入搜索内容"
                    onClickRightIcon={onClickRightIcon1}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <CodeBox
                code={noBtnSearch}
                title={'不带按钮'}
                description={'不带按钮。'}
            >
                <Search
                    size={size}
                    showBtn={false}
                    btnType="inside"
                    onChange={change}
                    placeholder="请输入搜索内容"
                    onClickRightIcon={onClickRightIcon1}
                    onClickBtn={onClickBtn}
                />
            </CodeBox>
            <CodeBox
                code={customSearch}
                title={'自定义输入框图标'}
                description={'自定义输入框图标。'}
            >
                <Search
                    size={size}
                    rightIconExist={true}
                    showBtn={false}
                    rightIcon={<SearchIcon />}
                    btnType="inside"
                    onChange={change}
                    placeholder="请输入搜索内容"
                    onClickRightIcon={onClickRightIcon1}
                />
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaSearch;
