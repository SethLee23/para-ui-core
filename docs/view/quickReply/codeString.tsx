/**
* @author linhd
* @date 2023/11/27 14:42
* @description 快捷回复
*/
export const basicQuickReplyCode = `
import {QuickReplyCode} from '@para-ui/core/QuickReply';

const [list, setList] = useState([
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '1'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '2'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '3'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '4'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '5'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '6'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '7'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '8'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '9'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '10'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '11'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '12'
    }
]);

const onChange = (arr)=>{
    setList(arr);
};

return (
    <QuickReplyCode 
        list={list} 
        onChange={onChange} 
    />
);

`;

export const basicQuickReply = `
import QuickReply from '@para-ui/core/QuickReply';

const [list, setList] = useState([
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '1'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '2'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '3'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '4'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '5'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '6'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '7'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '8'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '9'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '10'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '11'
    },
    {
        label: '快捷回复文本内容, 快捷回复文本',
        id: '12'
    }
]);
const [val, setVal] = useState('');

const onChange = (str)=>{
    setVal(str);
};

const onChangeList = (arr)=>{
    setList(arr);
};

return (
    <QuickReply value={val} list={list} onChange={onChange} onChangeList={onChangeList} style={{width: '590px'}}/>
);

`;
