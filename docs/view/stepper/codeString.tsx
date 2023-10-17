export const basicStepper = `import Stepper from "@para-ui/core/Stepper";

const steps = ["邮件验证", "密码重置", "完成重置"];

return (
  <>
    <Stepper steps={steps} />
  </>
);
`
export const stepperWithIcon = `import Stepper from "@para-ui/core/Stepper";
import Accelerate from "@para-ui/icons/Accelerate";
import Unlock from "@para-ui/icons/Unlock";
import StopCircle from "@para-ui/icons/StopCircle";

const stepsWithIcon = [
    {label: '邮件验证', icon: <Accelerate size='medium'/>},
    {label: '密码重置', icon: <Unlock size='medium'/>},
    {label: '完成重置', icon: <StopCircle size='medium'/>}
];

return (
  <>
    <Stepper steps={stepsWithIcon} current={1} />
  </>
);
`
export const errWithIcon = `import Stepper from "@para-ui/core/Stepper";
import Accelerate from "@para-ui/icons/Accelerate";
import Unlock from "@para-ui/icons/Unlock";
import StopCircle from "@para-ui/icons/StopCircle";

const stepsWithIcon = [
    {label: '邮件验证', icon: <Accelerate size='medium'/>},
    {label: '密码重置', icon: <Unlock size='medium'/>},
    {label: '完成重置', icon: <StopCircle size='medium'/>}
];

return (
  <>
    <Stepper errorStep={1} steps={stepsWithIcon} current={1} />
  </>
);
`
export const descIcon = `import Stepper from "@para-ui/core/Stepper";
import Accelerate from "@para-ui/icons/Accelerate";
import Unlock from "@para-ui/icons/Unlock";
import StopCircle from "@para-ui/icons/StopCircle";

const descData = [
    {label: '邮件验证', icon: <Accelerate size='medium'/>,description:'这是描述'},
    {label: '密码重置', icon: <Unlock size='medium'/>,description:'这是描述'},
    {label: '完成重置', icon: <StopCircle size='medium'/>,description:'这是描述'}
];

return (
  <>
    <Stepper steps={descData} current={1} />
  </>
);
`
export const changeStepper = `import Stepper from "@para-ui/core/Stepper";
import Accelerate from "@para-ui/icons/Accelerate";
import Unlock from "@para-ui/icons/Unlock";
import StopCircle from "@para-ui/icons/StopCircle";
import Button from "@para-ui/core/Button";

const [activeStep, setActiveStep] = React.useState(0);

const steps = ["邮件验证", "密码重置", "完成重置"];

const stepsWithIcon = [
    {label: '邮件验证', icon: <Accelerate size='medium'/>},
    {label: '密码重置', icon: <Unlock size='medium'/>},
    {label: '完成重置', icon: <StopCircle size='medium'/>}
];

const handleNext = () => {
  setActiveStep((prevActiveStep) => prevActiveStep + 1);
};

const handleBack = () => {
  setActiveStep((prevActiveStep) => prevActiveStep - 1);
};

return (
  <>
    <Stepper steps={steps} current={activeStep} />
    <Stepper steps={stepsWithIcon} current={activeStep} />
    <div style={{ textAlign: "center" }}>
      <Button
        disabled={activeStep === 0}
        onClick={handleBack}
        variant="outlined"
      >
        Back
      </Button>
      <Button onClick={handleNext} style={{ marginLeft: "15px" }}>
        {activeStep === steps.length - 1 ? "Finish" : "Next"}
      </Button>
    </div>
  </>
);
`