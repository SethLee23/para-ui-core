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
return(
    <>
    <Switch
        label={"标题"}
        labelTooltip={{ tooltip: "帮助提示" }}
        onChange={onChange}
        />
    </>
)
`;

export const descOtherSwitch = `
import Switch from '@para-ui/core/Switch';

const onChange = (checked: boolean) => {
    console.log(\`switch to \${checked}\`);
};

return(
    <>
    <Switch
    desc={"描述"}
    descPlacement={'end'}
    defaultChecked
    onChange={onChange}
    />
    </>
)
`;

export const descSwitch = `
import Switch from '@para-ui/core/Switch';

const onChange = (checked: boolean) => {
    console.log(\`switch to \${checked}\`);
};

return(
    <>
        <Switch
            desc={"描述"}
            required
            descTooltip={{
            tooltip: "帮助提示"
            }}
            onChange={onChange}
        />
    </>
)
`;

export const supSwitch = `
import Switch from '@para-ui/core/Switch';

const onChange = (checked: boolean) => {
    console.log(\`switch to \${checked}\`);
};

return(
    <>
        <Switch
            supText={"辅助文案"}
            desc={"描述"}
            labelTooltip={{ tooltip: "帮助提示" }}
            onChange={onChange}
        />
    </>
)
`;

export const supButtonSwitch = `
import Switch from '@para-ui/core/Switch';

const onChange = (checked: boolean) => {
    console.log(\`switch to \${checked}\`);
};

return(
    <>
        <Switch
            supText={<a href='www.baidu.com'>点击操作</a>}
            desc={"描述"}
            labelTooltip={{ tooltip: "帮助提示" }}
            onChange={onChange}
        />
    </>
)
`;


export const switchWithLoading = `
import Switch from '@para-ui/core/Switch';

return(
    <>
        <Switch loadingTitle='正在执行中' loading  defaultChecked />
    </>
)
`;

export const switchWithHelp = `
import Switch from '@para-ui/core/Switch';

return(
    <>
        <Switch label={'启用'} labelTooltip={{tooltip: '帮助提示'}}/>
    </>
)
`;

export const disabledTipSwitch = `
import Switch from '@para-ui/core/Switch';

return(
    <>
        <Switch disabled={true} disabledTooltip={{title:'禁用原因'}}/>
        <br/>
        <Switch disabled={true} defaultChecked disabledTooltip={{title:'禁用原因'}}/>
    </>
)
`;


