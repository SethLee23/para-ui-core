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

<span><span>启用</span><Switch defaultChecked/></span>
<span><span>禁用</span><Switch/></span>
`;


