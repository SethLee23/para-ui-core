/**
* @author linhd
* @date 2024/8/16 16:36
* @description 验证码
*/
export const basicInputCode = `
import InputCode from "@para-ui/core/InputCode";
import {Delay} from '@paraview/lib';

const [valueCom, setValueCom] = useState<string[]>(new Array(6).fill(''));

const changeVal = (val: string[]) => {
    console.log(val)
    setValueCom(val);
}

const onFinish = (val: string) => {
    console.log(val);
}

const onReset = async () => {
    await Delay(300)
    return true;
}

return (
    <InputCode.Card
        value={valueCom}
        sendText={'验证码已发送至 +184****0000，'}
        refreshCountdown={1}
        onChange={changeVal}
        onFinish={onFinish}
        onReset={onReset}
    />
);
`;

export const basic4InputCode = `
import InputCode from "@para-ui/core/InputCode";
import {Delay} from '@paraview/lib';

const [valueCom, setValueCom] = useState<string[]>(new Array(6).fill(''));

const changeVal = (val: string[]) => {
    console.log(val)
    setValueCom(val);
}

const onFinish = (val: string) => {
    console.log(val);
}

const onReset = async () => {
    await Delay(300)
    return true;
}

return (
    <InputCode.Card
        value={valueCom}
        sendText={'验证码已发送至 +184****0000，'}
        cardNumber={4}
        separator={none}
        refreshCountdown={1}
        onChange={changeVal}
        onFinish={onFinish}
        onReset={onReset}
    />
);
`;

export const underlineInputCode = `
import InputCode from "@para-ui/core/InputCode";
import {Delay} from '@paraview/lib';

const [valueCom, setValueCom] = useState<string[]>(new Array(6).fill(''));

const changeVal = (val: string[]) => {
    console.log(val)
    setValueCom(val);
}

const onFinish = (val: string) => {
    console.log(val);
}

const onReset = async () => {
    await Delay(300)
    return true;
}

return (
    <InputCode.Card
        value={valueCom}
        sendText={'验证码已发送至 +184****0000，'}
        refreshCountdown={1}
        type={'underline'}
        onChange={changeVal}
        onFinish={onFinish}
        onReset={onReset}
    />
);
`;

export const underline4InputCode = `
import InputCode from "@para-ui/core/InputCode";
import {Delay} from '@paraview/lib';

const [valueCom, setValueCom] = useState<string[]>(new Array(6).fill(''));

const changeVal = (val: string[]) => {
    console.log(val)
    setValueCom(val);
}

const onFinish = (val: string) => {
    console.log(val);
}

const onReset = async () => {
    await Delay(300)
    return true;
}

return (
    <InputCode.Card
        value={valueCom}
        sendText={'验证码已发送至 +184****0000，'}
        cardNumber={4}
        separator={none}
        refreshCountdown={1}
        type={'underline'}
        onChange={changeVal}
        onFinish={onFinish}
        onReset={onReset}
    />
);
`;

export const basicInputInputCode = `
import InputCode from "@para-ui/core/InputCode";
import {Delay} from '@paraview/lib';

const [valueCom, setValueCom] = useState<string>('');

const onGetCode = async () => {
    await Delay(300)
    return true;
}

const onChange = (val: string) => {
    setValueCom(val);
}

return (
    <InputCode.Input
        label={'验证码'}
        required={true}
        placeholder={'请输入验证码'}
        value={valueCom}
        onGetCode={onGetCode}
        onChange={onChange}
    />
)
`;

export const basicInputSplitInputCode = `
import InputCode from "@para-ui/core/InputCode";
import {Delay} from '@paraview/lib';

const [valueCom, setValueCom] = useState<string>('');

const onGetCode = async () => {
    await Delay(300)
    return true;
}

const onChange = (val: string) => {
    setValueCom(val);
}

return (
    <InputCode.Input
        label={'验证码'}
        required={true}
        placeholder={'请输入验证码'}
        value={valueCom}
        type={'btnSplit'}
        onGetCode={onGetCode}
        onChange={onChange}
    />
)
`;

export const basicErrorInputCode = `
import InputCode from "@para-ui/core/InputCode";
import {Delay} from '@paraview/lib';

const [valueCom, setValueCom] = useState<string[]>(new Array(6).fill(''));
const [valueCom1, setValueCom1] = useState<string>('');

const onGetCode = async () => {
    await Delay(300);
    return true;
};

const onChange1 = (val: string) => {
    setValueCom1(val);
};

const changeVal = (val: string[]) => {
    console.log(val);
    setValueCom(val);
};

const onFinish = (val: string) => {
    console.log(val);
};

const onReset = async () => {
    await Delay(300);
    return true;
};

return (
<>
    <InputCode.Card
        value={valueCom}
        sendText={'验证码已发送至 +184****0000，'}
        refreshCountdown={1}
        onChange={changeVal}
        onFinish={onFinish}
        onReset={onReset}
        error={true}
        helperText={'验证码错误'}
    />
    <br />
    <InputCode.Card
        value={valueCom}
        sendText={'验证码已发送至 +184****0000，'}
        refreshCountdown={1}
        type={'underline'}
        onChange={changeVal}
        onFinish={onFinish}
        onReset={onReset}
        error={true}
        helperText={'验证码错误'}
    />
    <br />
    <InputCode.Input
        label={'验证码'}
        required={true}
        placeholder={'请输入验证码'}
        value={valueCom1}
        onGetCode={onGetCode}
        onChange={onChange1}
        error={true}
        helperText={'验证码错误'}
    />
    <br />
    <InputCode.Input
        label={'验证码'}
        required={true}
        placeholder={'请输入验证码'}
        value={valueCom1}
        type={'btnSplit'}
        onGetCode={onGetCode}
        onChange={onChange1}
        error={true}
        helperText={'验证码错误'}
    />
</>
);
`;
