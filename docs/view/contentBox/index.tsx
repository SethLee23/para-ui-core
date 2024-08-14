import React, { FunctionComponent } from 'react';
import ContentBox from 'src/ContentBox';
import APITable from '../../components/apiTable';
import CodeBox from '../../components/codeBox';
import Title from '../../components/title';
import apiData from './api';
import { contentLoading } from './codeString';
import './index.scss';
import Button from 'src/Button';

const ParaContainer: FunctionComponent = () => {
    const [loading, setLoading] = React.useState(false);
    const [empty, setEmpty] = React.useState(false);
    const [loadingOverlay, setLoadingOverlay] = React.useState(true);

    return (
        <div className={'paraui-contentBox-demo'}>
            <Title name={'内容填充容器'}>代码演示</Title>

            <CodeBox
                code={contentLoading}
                title={'loading'}
                description={'内容填充容器'}
                components={{ ContentBox }}
            >
                <div style={{ height: '300px' }}>
                    <Button
                        onClick={() => {
                            setLoading(true);
                            setLoadingOverlay(true);
                        }}
                    >
                        加载中（展示内容）
                    </Button>
                    <Button
                        style={{ marginLeft: '10px' }}
                        onClick={() => {
                            setLoading(true);
                            setLoadingOverlay(false);
                        }}
                    >
                        加载中（不展示内容）
                    </Button>
                    <Button
                        style={{ marginLeft: '10px' }}
                        onClick={() => {
                            setLoading(false);
                            setEmpty(true);
                        }}
                    >
                        空数据
                    </Button>
                    <Button
                        style={{ marginLeft: '10px' }}
                        onClick={() => {
                            setLoading(false);
                            setEmpty(false);
                        }}
                    >
                        清空状态
                    </Button>
                    <ContentBox
                        loading={loading}
                        empty={empty}
                        scroll={true}
                        loadingOverlay={loadingOverlay}
                        style={{
                            border: '1px solid #f0f0f0',
                            borderRadius: '10px',
                            display: 'flex',
                            justifyContent: 'center',
                            marginTop: '10px'
                        }}
                    >
                        <div
                            style={{
                                height: '100px',
                                width: '100%',
                                backgroundColor: 'rgb(240, 240, 240)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            数据1
                        </div>
                        <div
                            style={{
                                height: '100px',
                                width: '100%',
                                marginTop: '10px',
                                backgroundColor: 'rgb(240, 240, 240)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            数据2
                        </div>
                        <div
                            style={{
                                height: '100px',
                                width: '100%',
                                marginTop: '10px',
                                backgroundColor: 'rgb(240, 240, 240)',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}
                        >
                            数据3
                        </div>
                    </ContentBox>
                </div>
            </CodeBox>
            <APITable data={apiData} />
        </div>
    );
};

export default ParaContainer;
