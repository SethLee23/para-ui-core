import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Container from 'src/Container';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {ltrbContainer, tlrbContainer, tlrContainer, trbContainer} from './codeString';
import apiData from './api';
import './index.scss';

const ParaContainer: FunctionComponent = () => {

    return (
        <div className={'paraui-container-demo'}>
            <Title name={'容器'}>代码演示</Title>
            <CodeBox
                code={ltrbContainer}
                title={'ltrb'}
                description={'左 上中下。'}
                components={{Container}}
            >
                <div style={{height: '500px'}}>
                    <Container
                        type={'ltrb'}
                        top={<div>top</div>}
                        left={<div>left</div>}
                        right={<div>right</div>}
                        bottom={<div>bottom</div>}
                        topStyle={{backgroundColor: '#1E80FF'}}
                        leftStyle={{width: '100px', backgroundColor: 'red'}}
                        rightStyle={{height: '100px', backgroundColor: '#86909C'}}
                        bottomStyle={{backgroundColor: '#FFA150'}}
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={tlrbContainer}
                title={'tlrb'}
                description={'上 左右 下。'}
                components={{Container}}
            >
                <div style={{height: '500px'}}>
                    <Container
                        type={'tlrb'}
                        top={<div>top</div>}
                        left={<div>left</div>}
                        right={<div>right</div>}
                        bottom={<div>bottom</div>}
                        topStyle={{backgroundColor: '#1E80FF'}}
                        leftStyle={{width: '100px', backgroundColor: 'red'}}
                        rightStyle={{backgroundColor: '#86909C'}}
                        bottomStyle={{backgroundColor: '#FFA150'}}
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={tlrContainer}
                title={'tlr'}
                description={'上 左右。'}
                components={{Container}}
            >
                <div style={{height: '500px'}}>
                    <Container
                        type={'tlr'}
                        top={<div>top</div>}
                        left={<div>left</div>}
                        right={<div>right</div>}
                        topStyle={{backgroundColor: '#1E80FF'}}
                        leftStyle={{width: '100px', backgroundColor: 'red'}}
                        rightStyle={{backgroundColor: '#86909C'}}
                    />
                </div>
            </CodeBox>
            <CodeBox
                code={trbContainer}
                title={'trb'}
                description={'上 中 下。'}
                components={{Container}}
            >
                <div style={{height: '500px'}}>
                    <Container
                        type={'trb'}
                        top={<div>top</div>}
                        right={<div>right</div>}
                        bottom={<div>bottom</div>}
                        topStyle={{backgroundColor: '#1E80FF'}}
                        rightStyle={{backgroundColor: '#86909C'}}
                        bottomStyle={{backgroundColor: '#FFA150'}}
                    />
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaContainer;
