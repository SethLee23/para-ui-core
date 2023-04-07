/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicAutoTips = `
import AutoTips from '@para-ui/core/AutoTips';

<div style={{width: '100px'}}>
   <AutoTips>超出超出超出超出超出超出超出超出超出超出</AutoTips>
</div>
`;

export const posAutoTips = `
import AutoTips from '@para-ui/core/AutoTips';

<div style={{width: '100px'}}>
    <AutoTips
        placement={"top-start"}
    >超出超出超出超出超出超出超出超出超出超出</AutoTips>
</div>
`;

export const contentAutoTips = `
import AutoTips from '@para-ui/core/AutoTips';

<div style={{width: '100px'}}>
   <AutoTips
       tips={
          <div>自定义超出内容</div>
       }                 
   >超出超出超出超出超出超出超出超出超出超出</AutoTips>
</div>
`;


export const autoTipsMultilineDemo = `
import {AutoTipsMultiline} from 'src/AutoTips';

<div style={{width: '100px'}}>
    <AutoTipsMultiline line={3}>超出超出超出超出超出超出超出超出超出超出</AutoTipsMultiline>
</div>
`;
