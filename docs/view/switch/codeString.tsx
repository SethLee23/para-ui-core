/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicSwitch = `
import Switch from '@para-ui/core/Switch';

const onChange = (checked: boolean) => {
    console.log(\`switch to \${checked}\`);
};

<Switch defaultChecked onChange={onChange}/>
`;

export const descSwitch = `
import Switch from '@para-ui/core/Switch';

const onChange = (checked: boolean) => {
    console.log(\`switch to \${checked}\`);
};

<Switch
label={"标题"}
desc={"描述"}
labelTooltip={{ tooltip: "帮助提示" }}
defaultChecked
onChange={onChange}
/>
`;

export const supSwitch = `
import Switch from '@para-ui/core/Switch';

const onChange = (checked: boolean) => {
    console.log(\`switch to \${checked}\`);
};

<Switch
label={"标题"}
supText={"辅助文案"}
labelTooltip={{ tooltip: "帮助提示" }}
defaultChecked
onChange={onChange}
/>
`;

export const disabledSwitch = `
import Switch from '@para-ui/core/Switch';

<Switch disabled/>
<br/>
<br/>
<Switch disabled defaultChecked/>
`;

export const switchWithLoading = `
import Switch from '@para-ui/core/Switch';

<Switch loading/>
<br/>
<br/>
<Switch loading defaultChecked/>
`;

export const switchWithText = `
import Switch from '@para-ui/core/Switch';

<Switch defaultChecked label={'启用'}/>
<Switch label={'禁用'}/>
`;

export const switchWithHelp = `
import Switch from '@para-ui/core/Switch';

<Switch defaultChecked label={'启用'} labelTooltip={{tooltip: '帮助提示'}}/>
<Switch label={'禁用'}  disabled labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}/>
`;

export const disabledTipSwitch = `
import Switch from '@para-ui/core/Switch';

<Switch disabled={true} disabledTitle={"disabled"}/>
`;


