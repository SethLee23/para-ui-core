import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    btnType,
    btnWithIcon,
    btnSize,
    btnWithLoading,
    btnDisabled,
    btnDanger,
    splitButton,
    linkBtnType
} from './codeString';
import apiData, {splitApiData} from './api';
import Search from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import More from "@para-ui/icons/More";
import Plus from '@para-ui/icons/Plus';


import './index.scss';

//按钮
const ParaButton: FunctionComponent = () => {
    const [loading, setLoading] = React.useState(false);

    return (
        <div className={'paraui-button-demo'}>
            <Title name={'按钮'}>代码演示</Title>
            <CodeBox code={btnType} title={'按钮类型'} description={'主按钮、次按钮、文本按钮'}>
                <Button variant="contained">
                    contained
                </Button>
                <Button variant="outlined" startIcon={<Plus />}>
                    新增
                </Button>
                <Button variant="text">
                    text
                </Button>
            </CodeBox>
            <CodeBox code={linkBtnType} title={'link 按钮'} description={'点击跳转，行为和 <a> 链接一致'}>
                <Button variant="outlined" href={'http://fed.paraview.cn/fed'} target={'_blank'}>
                    链接
                </Button>
                <Button variant="outlined" href={'http://fed.paraview.cn/fed'} target={'_blank'} disabled>
                    链接
                </Button>
                <Button.IconButton variant="outlined" toolTipTitle={'search'} href={'http://fed.paraview.cn/fed'}>
                    <Search/>
                </Button.IconButton>
            </CodeBox>
            <CodeBox code={btnWithIcon} title={'图标按钮'} description={'Button可嵌入图标组件，Button.IconButton为纯图标按钮'}>
                <Button variant="contained" startIcon={<Search/>}>
                    contained
                </Button>
                <Button variant="contained" endIcon={<Search/>}>
                    contained
                </Button>
                <Button variant="outlined" startIcon={<Search/>}>
                    outlined
                </Button>
                <Button.IconButton toolTipTitle={'search'}>
                    <Search/>
                </Button.IconButton>
                <Button.IconButton variant={'outlined'} toolTipTitle={'search'}>
                    <Search/>
                </Button.IconButton>
                <Button.IconButton variant={'activate'} toolTipTitle={'search'}>
                    <Search/>
                </Button.IconButton>
                <Button.IconButton variant={'text'} size={'small'} toolTipTitle={'search'}>
                    <Search/>
                </Button.IconButton>
            </CodeBox>
            <CodeBox code={btnSize} title={'按钮尺寸'} description={'按钮有大、中两种尺寸'}>
                <Button variant="contained" size={'large'}>
                    large
                </Button>
                <Button variant="contained" size={'medium'}>
                    medium
                </Button>
                <Button variant="contained" size={'small'}>
                    small
                </Button>
                <Button.IconButton toolTipTitle={'search'} size={'large'}>
                    <Search/>
                </Button.IconButton>
                <Button.IconButton toolTipTitle={'search'} size={'medium'}>
                    <Search/>
                </Button.IconButton>
                <Button.IconButton toolTipTitle={'search'} size={'small'}>
                    <Search/>
                </Button.IconButton>
                <Button.IconButton variant={'text'} toolTipTitle={'search'} size={'large'}>
                    <Search/>
                </Button.IconButton>
                <Button.IconButton variant={'text'} toolTipTitle={'search'} size={'medium'}>
                    <Search/>
                </Button.IconButton>
                <Button.IconButton variant={'text'} toolTipTitle={'search'} size={'small'}>
                    <Search/>
                </Button.IconButton>
            </CodeBox>
            <CodeBox code={btnWithLoading} title={'加载中状态'} description={'添加 loading 属性即可让按钮处于加载状态'}>
                <Button loading>
                    loading
                </Button>
                <Button variant={'outlined'} loading>
                    loading
                </Button>
                <Button.IconButton loading>
                    <Off/>
                </Button.IconButton>
                <Button.IconButton variant={'outlined'} loading>
                    <Off/>
                </Button.IconButton>
                <Button.IconButton toolTipTitle={'测试'} variant={'text'} size={'small'} loading={loading}
                                   onClick={() => {
                                       setLoading(true)
                                       setTimeout(() => {
                                           setLoading(false)
                                       }, 3000);
                                   }}>
                    <Off/>
                </Button.IconButton>
            </CodeBox>
            <CodeBox code={btnDisabled} title={'不可用状态'} description={'添加 disabled 属性即可让按钮处于不可用状态'}>
                <section className={'btn-disabled'}>
                    <span>
                        <Button disabled>
                            disabled
                        </Button>
                    </span>
                    <span>
                        <Button disabled toolTipTitle={'disabled'}>
                            disabled tip
                        </Button>
                    </span>
                    <span>
                        <Button.IconButton disabled toolTipTitle={'disabled'}>
                            <Off/>
                        </Button.IconButton>
                    </span>
                </section>
            </CodeBox>
            <CodeBox code={btnDanger} title={'危险按钮'} description={'添加 danger 属性即可让按钮处于危险状态'}>
                <Button danger>
                    contained danger
                </Button>
                <Button variant={'outlined'} danger>
                    outlined danger
                </Button>
                <Button.IconButton danger>
                    <Off/>
                </Button.IconButton>
                <Button.IconButton variant={'outlined'} danger>
                    <Off/>
                </Button.IconButton>
            </CodeBox>
            <CodeBox code={splitButton} title={'分体式按钮'} description={'Button.SplitButton 分体式按钮'}>
                <section className={'split-btn-code'}>
                    <Button.SplitButton
                        options={[
                            {
                                value: '1',
                                label: 'btn1',
                                type: '1'
                            },
                            {
                                value: '2',
                                label: 'btn2',
                                type: '2',
                                disabled: true,
                                disabledTooltip: {
                                    title: 'disabled'
                                }
                            },
                            {
                                value: '3',
                                label: 'btn3',
                                type: '3'
                            }
                        ]}
                        onClick={(option: any, evt?: any) => {
                            console.log(option);
                        }}
                    />
                    <Button.SplitButton
                        hideStartIcon={true}
                        options={[{
                                value: '1',
                                label: 'btn1',
                                type: '1'
                            }]}
                        onClick={(option: any, evt?: any) => {
                            console.log(option);
                        }}
                    />
                    <Button.SplitButton
                        iconButton={true}
                        variant='outlined'
                        buttonText={<More/>}
                        options={[{
                                value: '1',
                                label: 'btn1',
                                type: '1'
                            }]}
                        onClick={(option: any, evt?: any) => {
                            console.log(option);
                        }}
                    />
                    <Button.SplitButton
                        variant='text'
                        buttonText='更多'
                        options={[{
                                value: '1',
                                label: 'btn1',
                                type: '1'
                            }]}
                        onClick={(option: any, evt?: any) => {
                            console.log(option);
                        }}
                    />
                    <Button.SplitButton
                        variant='text'
                        buttonText='更多'
                        hideStartIcon={true}
                        options={[{
                                value: '1',
                                label: 'btn1',
                                type: '1'
                            }]}
                        onClick={(option: any, evt?: any) => {
                            console.log(option);
                        }}
                    />
                    <Button.SplitButton
                        iconButton={true}
                        buttonText={<More/>}
                        options={[{
                                value: '1',
                                label: 'btn1',
                                type: '1'
                            }]}
                        onClick={(option: any, evt?: any) => {
                            console.log(option);
                        }}
                    />
                </section>
            </CodeBox>
            <APITable data={apiData}/>
            <APITable data={splitApiData} showApi={false} subTitle={'分体式按钮'}/>
        </div>
    );
};

export default ParaButton;
