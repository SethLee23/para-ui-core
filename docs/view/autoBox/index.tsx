import React, {FunctionComponent, useRef, useState} from 'react';
import CodeBox from '../../components/codeBox';
import AutoBox from 'src/AutoBox';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicAutoBox, showNumAutoBox, customContentAutoBox, customMoreAutoBox} from './codeString';
import apiData from './api';
import './index.scss';

const ParaAutoBox: FunctionComponent = () => {
    const [open, setOpen] = useState<boolean>(false)
    const [moreBol, setMoreBol] = useState<boolean>(false)
    const [list1] = useState<any>([
        <Button variant={"outlined"}>按钮1</Button>,
        <Button variant={"outlined"}>按钮2</Button>,
        <Button variant={"outlined"}>按钮3</Button>,
        <Button variant={"outlined"}>按钮4</Button>,
        <Button variant={"outlined"}>按钮5</Button>,
    ])
    const posDom = useRef<any>();

    const list = [
        <Button variant={"outlined"}>按钮1</Button>,
        <Button variant={"outlined"}>按钮2</Button>,
        <Button variant={"outlined"}>按钮3</Button>,
        <Button variant={"outlined"}>按钮4</Button>,
        <Button variant={"outlined"}>按钮5</Button>,
    ]

    const clickbtn = () => {
        if (!moreBol) return;
        console.log('打开')
        setOpen(true);
    }

    const closeFunc = () => {
        console.log('关闭')
        setOpen(false);
    }

    const showMore = (bol: boolean) => {
        setMoreBol(bol);
    }

    return (
        <div className={'paraui-auto-box-demo'}>
            <Title name={'超出自适应盒子'}>代码演示</Title>
            <CodeBox
                code={basicAutoBox}
                title={'基本'}
                description={'基本。'}
            >
                <AutoBox className='auto-box-demo' list={list} />
            </CodeBox>
            <CodeBox
                code={showNumAutoBox}
                title={'指定渲染个数'}
                description={'指定渲染个数,将不触发自适应。'}
            >
                <AutoBox className='auto-box-demo' list={list} showNum={3}/>
            </CodeBox>
            <CodeBox
                code={customContentAutoBox}
                title={'自定义更多'}
                description={'自定义更多。'}
            >
                <AutoBox
                    list={list}
                    className='auto-box-demo'
                    moreCustomize={<Button variant={"outlined"}>更多</Button>}
                />
            </CodeBox>
            <CodeBox
                code={customMoreAutoBox}
                title={'自定义定位元素'}
                description={'注意, 这个list必须用useState控制一下,要不然无法显示更多下拉。'}
            >
                <div className={'custom-parui-auto-box'}>
                    <AutoBox
                        className='auto-box-demo'
                        list={list1}
                        anchorEl={posDom.current}
                        hideMore={true}
                        openMore={open}
                        onCloseMore={closeFunc}
                        onShowMore={showMore}
                    />
                    <div ref={posDom} onClick={clickbtn}>
                        <Button variant={"outlined"}>更多</Button>
                    </div>
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaAutoBox;
