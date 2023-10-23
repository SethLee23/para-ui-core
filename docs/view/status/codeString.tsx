/**
* @author Hanz
* @date 2022/11/9 1:52 PM
* @description
*/
export const basicUsage = `
import Status from '@para-ui/core/Status';

<Status text={'信息'} status={'info'}/>
<br/>
<Status text={'成功'} status={'success'}/>
<br/>
<Status text={'警告'} status={'warning'}/>
<br/>
<Status text={'失败'} status={'error'}/>
<br/>
<Status text={'完成'} status={'completed'}/>
`;

export const iconUsage = `
import Status from '@para-ui/core/Status';

<Status text={'已成功'} icon={<CheckCircleF/>}/>
<br/>
<Status text={'失败了'} icon={<CloseCircleF/>}/>
<br/>
<Status text={'成功了'} icon={'success'}/>
<br/>
<Status text={'失败了'} icon={'error'}/>
// 内置success和error图标
`;

export const customUsage = `
import Status from '@para-ui/core/Status';

<Status text={'已成功'} color='red' />
`;


