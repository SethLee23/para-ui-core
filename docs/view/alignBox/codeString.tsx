/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicAlignBox = `
import AlignBox from '@para-ui/core/AlignBox';
import Help from '@para-ui/core/Help';
import Tag from '@para-ui/core/Tag';
import FeiShu from "@para-ui/icons/FeiShu";
import Application from "@para-ui/icons/Application";

return (
    <AlignBox>
        <Application/>
        <span>居中对齐</span>
        <Help title={'帮助提示'}/>
        <span>居中对齐</span>
        <Help title={"帮助提示"} placement={"right"}>
            <FeiShu />
        </Help>
        <Tag marginRight="8px">Tag</Tag>
        <Tag size="small" marginRight="8px">Tag</Tag>
        <Tag type='outline' marginRight="8px">Tag</Tag>
        <Tag type='outline' size='small'>Tag</Tag> 
    </AlignBox>
)
`;

export const flexAlignBox = `
import AlignBox from '@para-ui/core/AlignBox';
import Help from '@para-ui/core/Help';
import Tag from '@para-ui/core/Tag';
import FeiShu from "@para-ui/icons/FeiShu";
import Application from "@para-ui/icons/Application";

return (
    <AlignBox alignType={'flex'}>
        <Application/>
        <span>居中对齐</span>
        <Help title={'帮助提示'}/>
        <span>居中对齐</span>
        <Help title={"帮助提示"} placement={"right"}>
            <FeiShu />
        </Help>
        <Tag marginRight="8px">Tag</Tag>
        <Tag size="small" marginRight="8px">Tag</Tag>
        <Tag type='outline' marginRight="8px">Tag</Tag>
        <Tag type='outline' size='small'>Tag</Tag> 
    </AlignBox>
)
`;
