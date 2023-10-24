/**
 * @author jill
 * @date 2022/3/11 下午4:32
 * @description progress 文档
 */
import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Progress from 'src/Progress';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    progressNomal,
    progressCircle,
    progressDashboard,
    progressFormat,
    progressLinecap,
    progressDivided,
    progressGradient,
    progressSteps
} from "./codeString";
import apiData from './api';
import './index.scss';

//按钮
const ParaButton: FunctionComponent = () => {

    return (
        <div className={'paraui-progress-demo'}>
            <Title name={'进度条'}>代码演示</Title>

            <CodeBox components={{Progress}} code={progressNomal} title={'进度条'} description={'标准的进度条。'}>
                <Progress percent={30}/>
                <Progress percent={50} status="active"/>
                <Progress percent={70} status="exception"/>
                <Progress percent={100}/>
                <Progress percent={50} showInfo={false}/>
            </CodeBox>

            <CodeBox  components={{Progress}} code={progressCircle} title={'进度圈'} description={'圆形的进度。'}>
                <Progress type="circle" percent={75}/>
                <Progress type="circle" percent={70} status="exception"/>
                <Progress type="circle" percent={100} width={80}/>
            </CodeBox>

            <CodeBox components={{Progress}} code={progressDashboard} title={'仪表盘'}
                     description={'通过设置 type=dashboard，可以很方便地实现仪表盘样式的进度条。若想要修改缺口的角度，可以设置 gapDegree 为你想要的值。'}>
                <Progress type="dashboard" percent={75}/>
                <Progress type="dashboard" percent={75} gapDegree={30}/>
            </CodeBox>

            <CodeBox components={{Progress}} code={progressFormat} title={'自定义文字格式'} description={'format 属性指定格式。'}>
                <Progress type="circle" percent={75} format={percent => `${percent} Days`}/>
                <Progress type="circle" percent={100} format={() => 'Done'}/>
            </CodeBox>

            <CodeBox components={{Progress}} code={progressDivided} title={'分段进度条'} description={'标准的进度条。type="circle|dashboard" 时不支持分段颜色。'}>
                <Progress percent={60} success={{percent: 70}}/>
                <Progress percent={60} success={{percent: 30}} type="circle"/>
                <Progress percent={60} success={{percent: 30}} type="dashboard"/>
            </CodeBox>

            {/*<CodeBox code={progressLinecap} title={'圆角/方角边缘'}
                     description={'通过设定 strokeLinecap="square|round" 可以调整进度条边缘的形状'}>
                <Progress strokeLinecap="square" percent={75}/>
                <Progress strokeLinecap="square" type="circle" percent={75}/>
                <Progress strokeLinecap="square" type="dashboard" percent={75}/>
            </CodeBox>*/}

            <CodeBox components={{Progress}} code={progressGradient} title={'自定义进度条渐变色'} description={'linear-gradient 的封装。推荐只传两种颜色。'}>
                <Progress
                    strokeColor={{
                        '0%': 'rgba(46,101,230,1)',
                        '10%': 'rgba(19,191,76,1)',
                    }}
                    percent={99.9}
                />
                <Progress
                    strokeColor={{
                        '0%': 'rgba(46,101,230,1)',
                        '100%': 'rgba(19,191,76,1)',
                    }}
                    direction={"rtl"}
                    percent={99.9}
                />
                <Progress
                    strokeColor={{
                        from: 'rgba(46,101,230,1)',
                        to: 'rgba(19,191,76,1)',
                    }}
                    percent={99.9}
                    status="active"
                />
                <Progress
                    type="circle"
                    strokeColor={{
                        '0%': 'rgba(46,101,230,1)',
                        '100%': 'rgba(19,191,76,1)',
                    }}
                    percent={90}
                />
                <Progress
                    type="circle"
                    strokeColor={[
                        'rgba(19,191,76,1)',
                        {
                            '100%': 'rgba(46,101,230,1)',
                            '0%': 'rgba(19,191,76,1)',
                        },
                    ]}
                    percent={[65, 100]}
                />
            </CodeBox>

            <CodeBox components={{Progress}} code={progressSteps} title={'步骤进度条'} description={'带步骤的进度条'}>
                <Progress percent={50} steps={3}/>
                <br/>
                <Progress percent={30} steps={5}/>
                <br/>
                <Progress percent={100} steps={5} strokeColor="rgba(19,191,76,1)"/>
            </CodeBox>

            <APITable data={apiData}/>
        </div>
    );
};
export default ParaButton;
