/**
* @author linhd
* @date 2022/3/23 8:30 PM
* @description 标题
*/
export const iconLabel = `
import Label from '@para-ui/core/Label';

<Label
    label={'标题'}
/>
<br />
<Label
    label={'标题'}
    required={true}
/>
<br />
<Label
    label={'标题'}
    tooltip={'帮组提示'}
/>
<br />
<Label
    label={'标题'}
    required={true}
    tooltip={'帮组提示'}
/>
<br />
<Label
    label={'标题'}
    required={true}
    tooltip={'帮组提示'}
    tooltipIcon={<WarningCircle />}
/>
`;

export const lineLabel = `
import Label from '@para-ui/core/Label';

<Label
    label={'标题'}
    tooltipType={'line'}
/>
<br />
<Label
    label={'标题'}
    required={true}
    tooltipType={'line'}
/>
<br />
<Label
    label={'标题'}
    tooltip={'帮组提示'}
    tooltipType={'line'}
/>
<br />
<Label
    label={'标题'}
    required={true}
    tooltip={'帮组提示'}
    tooltipType={'line'}
/>
`;
