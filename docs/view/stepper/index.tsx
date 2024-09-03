import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Stepper from 'src/Stepper';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicStepper, stepperWithIcon, changeStepper, errWithIcon,descIcon} from './codeString';
import apiData from './api';
import Accelerate from "@para-ui/icons/Accelerate";
import Unlock from "@para-ui/icons/Unlock";
import StopCircle from "@para-ui/icons/StopCircle";
import './index.scss';

//stepper
const ParaStepper: FunctionComponent = () => {
    const [activeStep, setActiveStep] = React.useState(0);

    const steps = ['邮件验证', '密码重置', '完成重置'];

    const stepsWithIcon = [
        {label: '邮件验证', icon: <Accelerate size='medium'/>},
        {label: '密码重置', icon: <Unlock size='medium'/>},
        {label: '完成重置', icon: <StopCircle size='medium'/>}
    ];
    const descData = [
        {label: '邮件验证', icon: <Accelerate size='medium'/>,description:'这是描述'},
        {label: '密码重置', icon: <Unlock size='medium'/>,description:'这是描述'},
        {label: '完成重置', icon: <StopCircle size='medium'/>,description:'这是描述'}
    ];
    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    return (
        <div className={'paraui-stepper-demo'}>
            <Title name={'步骤条'}>代码演示</Title>
            <CodeBox components={{Stepper,Accelerate,Unlock,StopCircle}} code={basicStepper} title={'基本'} description={'数字步骤条'}>
                <Stepper  steps={steps} activeStep={0}/>
            </CodeBox>
            <CodeBox components={{Stepper,Accelerate,Unlock,StopCircle}}  code={stepperWithIcon} title={'带图标的步骤条'} description={'图标步骤条'}>
                 <Stepper steps={stepsWithIcon} current={1}/>
            </CodeBox>
            <CodeBox components={{Stepper,Accelerate,Unlock,StopCircle}}  code={errWithIcon} title={'带失败状态的步骤条'} description={'失败状态的步骤条'}>
                <Stepper errorStep={1} steps={stepsWithIcon} current={1}/>
            </CodeBox>
            <CodeBox components={{Stepper,Accelerate,Unlock,StopCircle}}   code={descIcon} title={'带描述的步骤条'} description={'有描述的步骤条'}>
                <Stepper  steps={descData} current={1}/>
            </CodeBox>
            <CodeBox components={{Stepper,Accelerate,Unlock,StopCircle,Button}} code={changeStepper} title={'步骤切换'} description={'通常配合内容及按钮使用，表示一个流程的处理进度。'}>
                <Stepper steps={steps} current={activeStep}/>
                <br/>
                <Stepper steps={stepsWithIcon} current={activeStep}/>
                <br/>
                <br/>
                <div style={{textAlign: 'center'}}>
                    <Button disabled={activeStep === 0} onClick={handleBack} variant="outlined">
                        Back
                    </Button>
                    <Button onClick={handleNext} disabled={activeStep === steps.length - 1}
                            style={{marginLeft: '15px'}}>
                        {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                    </Button>
                </div>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaStepper;
