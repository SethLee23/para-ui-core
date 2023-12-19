/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicAutoBox = `
import Descriptions, {DescriptionsListProps} from '@para-ui/core/Descriptions';

const [list] = useState<DescriptionsListProps[]>([
    {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段',
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段',
    }
]);
const [list1] = useState<DescriptionsListProps[]>([
    {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段内容内容文字段内容内容文字段内容内容文字段内容内容文字段',
        column: 2
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段内容内容文字段内容内容文字段内容内容文字段内容内容文字段',
        column: 2
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段内容内容文字段内容内容文字段内容内容文字段内容内容文字段',
        column: 2
    }
]);
const [list2] = useState<DescriptionsListProps[]>([
    {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    }
]);
const [list3] = useState<DescriptionsListProps[]>([
    {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段',
        column: 4
    }
]);

return (
    <>
        <Descriptions title="标题文本" list={list} style={{maxWidth: '1080px'}}/>
        <br />
        <br />
        <Descriptions title="标题文本" list={list1} style={{maxWidth: '1080px'}}/>
        <br />
        <br />
        <Descriptions title="标题文本" list={list2} border={true} style={{maxWidth: '1080px'}}/>
        <br />
        <br />
        <br />
        <Descriptions title="标题文本" list={list3} layout={'vertical'} border={true} style={{maxWidth: '1080px'}}/>
    </>
);
`;

export const collapseAutoBox = `
import Descriptions, {DescriptionsListProps} from '@para-ui/core/Descriptions';

const [list] = useState<DescriptionsListProps[]>([
    {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段',
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段',
    },
    {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段',
    },
    {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段'
    },
     {
        label: '标题文字',
        content: '内容内容文字段',
    },
     {
        label: '标题文字',
        content: '内容内容文字段',
    }
]);

return (
   <Descriptions title="标题文本" list={list} style={{maxWidth: '1080px'}} collapse={true} />
);
`;
