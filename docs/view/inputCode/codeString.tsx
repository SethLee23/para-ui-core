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
