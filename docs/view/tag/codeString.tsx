/**
 * @author Hanz
 * @date 2022/2/14 下午2:29
 * @description
 */
export const basicTag = `
import Tag from '@para-ui/core/Tag';

<Tag>Tag</Tag>
`;

export const tagWithIcon = `
import Tag from '@para-ui/core/Tag';
import Accelerate from "@para-ui/icons/Accelerate";

<Tag icon={<Accelerate/>} closable>带图标</Tag>
`;

export const tagClosable = `
import Tag from '@para-ui/core/Tag';
import Accelerate from "@para-ui/icons/Accelerate";

const handleClose = (e: React.MouseEvent) => {
   console.log('Clicked close', e);
};

<Tag closable onClose={handleClose} icon={<Accelerate/>}>
    可关闭
</Tag>
`;

export const presetTag = `
import Tag from '@para-ui/core/Tag';

<Tag color={'red'}>
    red
</Tag>
<Tag color={'blue'}>
    blue
</Tag>
<Tag color={'green'}>
    green
</Tag>
<Tag color={'yellow'}>
    yellow
</Tag>
`;

export const customColor = `
import Tag from '@para-ui/core/Tag';

<Tag color={'#3666d6'}>
    #3666d6
</Tag>
`;

export const tagGroupCode = `
import {TagGroup} from '@para-ui/core/Tag';

const tagData = [
    {
        value: '1',
        label: 'tag1',
        closable: true,
        onClose: (e: any) => {
            console.log(e)
        }
    },
    {
        value: '2',
        label: 'tag2'
    }
];

<TagGroup data={tagData}
          onChange={(data: any, value) => {
              console.log('onchange::', data, value);
          }}
          increased
          increasedTag={{
              text: ''
          }}
/>
`;


