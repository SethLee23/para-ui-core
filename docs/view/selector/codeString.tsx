/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const SelectorLocalDemo = `
import Selector from '@para-ui/core/Selector';
const [val, setVal] = useState<any>([]);

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

return(
    <>
        <div style={{width: '100%', height: '500px'}}>
            <Selector
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                selectMode={"check"}
                data={data}
                breadcrumbsHead={{
                    label: '上海派拉',
                    value: ''
                }}
                onChange={onchange}
            />
         </div>
    </>
)
`;

export const SelectorLocalPaginationDemo = `
import Selector from '@para-ui/core/Selector';
const [val, setVal] = useState<any>([]);

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-4',
        key: '1-4',
        info: '14',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-5',
        key: '1-5',
        info: '15',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-6',
        key: '1-6',
        info: '16',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-7',
        key: '1-7',
        info: '17',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-8',
        key: '1-8',
        info: '18',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-9',
        key: '1-9',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

return (
    <>
        <div style={{width: '100%', height: '500px'}}>
            <Selector
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                selectMode={"check"}
                data={data}
                pagination={true}
                size={2}
                breadcrumbsHead={{
                    label: '上海派拉',
                    value: ''
                }}
                onChange={onchange}
            />
        </div>
    </>
)
`;

export const SelectorLocalListDemo = `
import Selector from '@para-ui/core/Selector';
const [val, setVal] = useState<any>([]);

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

return(
    <>
        <div style={{width: '100%', height: '500px'}}>
            <Selector
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                selectMode={"check"}
                data={data}
                showbreadcrumbsHead={false}
                onChange={onchange}
            />
        </div>
    </>
)
`;

export const SelectorLocalListPaginationDemo = `
import Selector from '@para-ui/core/Selector';
const [val, setVal] = useState<any>([]);

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

return (
    <>
        <div style={{width: '100%', height: '500px'}}>
            <Selector
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                selectMode={"check"}
                data={data}
                showbreadcrumbsHead={false}
                pagination={true}
                onChange={onchange}
            />
        </div>
    </>
)
`;

export const SelectorLocalAllDemo = `
import Selector from '@para-ui/core/Selector';
import {Confirm} from '@para-ui/core/Modal';
import {SelectorAnyJson} from '@para-ui/core/Selector/interface';
import {ToggleButtonGroup} from '@para-ui/core/ToggleButton';

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1',
        key: '1-1-1',
        parentId: '1-1',
        info: '111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-2',
        parentId: '1-1',
        key: '1-1-2',
        info: '112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-3',
        parentId: '1-1',
        key: '1-1-3',
        info: '113',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-3',
        parentId: '1-2',
        key: '1-2-3',
        info: '123',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3',
        key: '1-3',
        info: '13',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-1',
        key: '1-3-1',
        parentId: '1-3',
        info: '131',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-2',
        key: '1-3-2',
        parentId: '1-3',
        info: '132',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-3-3',
        parentId: '1-3',
        key: '1-3-3',
        info: '133',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
];

const data1: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
]

const disabledMapping: any = {
    '1': false,
    '2': true,
    '3': ['1-1']
}

const [val, setVal] = useState<any>([]);
const [nodeMode, setNodeMode] = useState<'leaf' | 'branch'>('leaf');
const [groupRange, setGroupRange] = useState<'search' | 'list' | 'searchList'>('search');
const [selectMode, setSelectMode] = useState<'check' | 'radio' | undefined>('check');
const [layout, setLayout] = useState<'lr' | 'tb' | 'list'>('lr');
const [disabled, setDisabled] = useState<any>('1');
const [detail, setDetail] = useState<boolean>(true);
const [selectTip, setSelectTip] = useState<any>(false);
const [search, setSearch] = useState<boolean>(true);
const [key, setKey] = useState<any>('');

/** 点击布局 */
const clickLayout = (evt: React.MouseEvent, type: 'lr' | 'tb' | 'list') => {
    setLayout(type)
}

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

/** 点击节点模式 */
const clickNodeMode = (evt: React.MouseEvent, type: 'leaf' | 'branch') => {
    setNodeMode(type);
    setKey(Math.random());
}

/** 点击节点模式 */
const clickSelectMode = (evt: React.MouseEvent, type: 'check' | 'radio' | undefined) => {
    setSelectMode(type);
    setKey(Math.random());
}

/** 禁用 */
const clickDisabled = (evt: React.MouseEvent, type: any) => {
    setDisabled(type);
}

/** 处理节点信息 */
const handNodeInfo = (item: SelectorAnyJson) => {
    return item;
}

/** 详情 */
const clickDetail = (evt: React.MouseEvent, bol: boolean) => {
    setDetail(bol);
}

/** 渲染详情 */
const detailRender = async (item: SelectorAnyJson) => {
    await Delay(1000);
    return item.mainTitle;
}

/** 搜索 */
const clickSearch = (evt: React.MouseEvent, type: boolean) => {
    setSearch(type);
    setKey(Math.random());
}

/** 搜索事件 */
const onSearch = async (val: string) => {
    console.log(val);
    await Delay(1000);
    return {data: {data: data1}};
}

/** 点击分组 */
const clickGroup = (evt: React.MouseEvent, type: 'search' | 'list' | 'searchList') => {
    setGroupRange(type);
    setKey(Math.random());
}

/** 选择提示 */
const clickSelectTip = (evt: React.MouseEvent, type: boolean) => {
    setSelectTip(type);
    setKey(Math.random());
}

const warnWithPromise = async () => {
    return await Confirm.warn({
        title: '提示',
        content: '是否选中当前数据',
    });
}

/** 选择事件 返回true不会触发onchange */
const onSelect = async (item: SelectorAnyJson | SelectorAnyJson[]) => {
    console.log(item, '选择事件')
    const bol = await warnWithPromise();
    return !bol;
}

return (
    <>
        <div className="config-line">
        <p>布局</p>
        <ToggleButtonGroup
            data={[
                {
                    value: 'lr',
                    label: '左右'
                },
                {
                    value: 'tb',
                    label: '上下'
                },
                {
                    value: 'list',
                    label: '只有列表'
                }
            ]}
            value={layout}
            exclusive
            onChange={clickLayout}
        />
        </div>
        <div className="config-line">
            <p>选择模式</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'check',
                        label: '复选'
                    },
                    {
                        value: 'radio',
                        label: '单选'
                    },
                    {
                        value: undefined,
                        label: '无'
                    }
                ]}
                value={selectMode}
                exclusive
                onChange={clickSelectMode}
            />
        </div>
        <div className="config-line">
            <p>节点渲染方式(只有初始化首次渲染生效)</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'leaf',
                        label: '叶子节点'
                    },
                    {
                        value: 'branch',
                        label: '分级节点'
                    }
                ]}
                value={nodeMode}
                exclusive
                onChange={clickNodeMode}
            />
        </div>
        <div className="config-line">
            <p>禁用</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: '1',
                        label: '不禁用'
                    },
                    {
                        value: '2',
                        label: '禁用所有'
                    },
                    {
                        value: '3',
                        label: '禁用1-1'
                    }
                ]}
                value={disabled}
                exclusive
                onChange={clickDisabled}
            />
        </div>
        <div className="config-line">
            <p>详情</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={detail}
                exclusive
                onChange={clickDetail}
            />
        </div>
        <div className="config-line">
            <p>搜索</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={search}
                exclusive
                onChange={clickSearch}
            />
        </div>
        <div className="config-line">
            <p>分组范围</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'search',
                        label: '搜索区域'
                    },
                    {
                        value: 'list',
                        label: '列表区域'
                    },
                    {
                        value: 'searchList',
                        label: '列表+搜索'
                    }
                ]}
                value={groupRange}
                exclusive
                onChange={clickGroup}
            />
        </div>
        <div className="config-line">
            <p>选择提示</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={selectTip}
                exclusive
                onChange={clickSelectTip}
            />
        </div>
        <div style={{width: '100%', height: '500px'}}>
            <Selector
                key={key}
                layout={layout}
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                selectMode={selectMode}
                data={data}
                breadcrumbsHead={{
                    label: '上海派拉',
                    value: ''
                }}
                handNodeInfo={handNodeInfo}
                nodeMode={nodeMode}
                disabled={disabledMapping[disabled]}
                detail={detail}
                detailRender={detailRender}
                groupType={[
                    {
                        label: '组织',
                        value: 'org'
                    },
                    {
                        label: '用户',
                        value: 'user'
                    }
                ]}
                groupRange={groupRange}
                search={search}
                onSearch={onSearch}
                onSelect={selectTip ? onSelect : undefined}
                onChange={onchange}
            />
        </div>
    </>
)
`;

export const SelectorReqAllDataDemo = `
import Selector from '@para-ui/core/Selector';
import {ToggleButtonGroup} from '@para-ui/core/ToggleButton';

const [val, setVal] = useState<any>([]);
const [pagination, setPagination] = useState<any>(false);
const [key, setKey] = useState<any>('');

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

const clickPagination = (evt: React.MouseEvent, type: boolean) => {
    setPagination(type);
    setKey(Math.random());
}

return(
    <>
        <div className="config-line">
            <p>分页</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '分页'
                    },
                    {
                        value: false,
                        label: '不分页'
                    }
                ]}
                value={pagination}
                exclusive
                onChange={clickPagination}
            />
        </div>
        <div style={{width: '100%', height: '500px'}}>
            <Selector
                key={key}
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                ctx={'demo'}
                url={'/selector/list'}
                selectMode={"check"}
                pagination={pagination}
                size={2}
                breadcrumbsHead={{
                    label: '上海派拉',
                    value: ''
                }}
                onChange={onchange}
            />
        </div>
    </>
)
`;

export const SelectorReqLazyDemo = `
import Selector from '@para-ui/core/Selector';
import {Confirm} from '@para-ui/core/Modal';
import {SelectorAnyJson} from '@para-ui/core/Selector/interface';
import {ToggleButtonGroup} from '@para-ui/core/ToggleButton';

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
]
const disabledMapping: any = {
    '1': false,
    '2': true,
    '3': ['1-1']
}

const [val, setVal] = useState<any>([]);
const [nodeMode, setNodeMode] = useState<'leaf' | 'branch'>('leaf');
const [groupRange, setGroupRange] = useState<'search' | 'list' | 'searchList'>('search');
const [selectMode, setSelectMode] = useState<'check' | 'radio' | undefined>('check');
const [disabled, setDisabled] = useState<any>('1');
const [selectTip, setSelectTip] = useState<any>(false);
const [detail, setDetail] = useState<boolean>(true);
const [search, setSearch] = useState<boolean>(true);
const [key, setKey] = useState<any>('');

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

/** 点击节点模式 */
const clickNodeMode = (evt: React.MouseEvent, type: 'leaf' | 'branch') => {
    setNodeMode(type);
    setKey(Math.random());
}

/** 点击节点模式 */
const clickSelectMode = (evt: React.MouseEvent, type: 'check' | 'radio' | undefined) => {
    setSelectMode(type);
    setKey(Math.random());
}

/** 禁用 */
const clickDisabled = (evt: React.MouseEvent, type: any) => {
    setDisabled(type);
}

/** 处理节点信息 */
const handNodeInfo = (item: SelectorAnyJson) => {
    item.child = item.data.child;
    return item;
}

/** 详情 */
const clickDetail = (evt: React.MouseEvent, bol: boolean) => {
    setDetail(bol);
}

/** 渲染详情 */
const detailRender = async (item: SelectorAnyJson) => {
    await Delay(1000);
    return item.mainTitle;
}

/** 搜索 */
const clickSearch = (evt: React.MouseEvent, type: boolean) => {
    setSearch(type);
    setKey(Math.random());
}

/** 搜索事件 */
const onSearch = async (val: string) => {
    console.log(val);
    await Delay(1000);
    return {data: {data: data}};
}

/** 点击分组 */
const clickGroup = (evt: React.MouseEvent, type: 'search' | 'list' | 'searchList') => {
    setGroupRange(type);
    setKey(Math.random());
}

/** 选择提示 */
const clickSelectTip = (evt: React.MouseEvent, type: boolean) => {
    setSelectTip(type);
    setKey(Math.random());
}

const warnWithPromise = async () => {
    return await Confirm.warn({
        title: '提示',
        content: '是否选中当前数据',
    });
}

/** 选择事件 返回true不会触发onchange */
const onSelect = async (item: SelectorAnyJson | SelectorAnyJson[]) => {
    console.log(item, '选择事件')
    const bol = await warnWithPromise();
    return !bol;
}

return(
    <>
        <div className="config-line">
            <p>选择模式</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'check',
                        label: '复选'
                    },
                    {
                        value: 'radio',
                        label: '单选'
                    },
                    {
                        value: undefined,
                        label: '无'
                    }
                ]}
                value={selectMode}
                exclusive
                onChange={clickSelectMode}
            />
        </div>
        <div className="config-line">
            <p>节点渲染方式(只有初始化首次渲染生效)</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'leaf',
                        label: '叶子节点'
                    },
                    {
                        value: 'branch',
                        label: '分级节点'
                    }
                ]}
                value={nodeMode}
                exclusive
                onChange={clickNodeMode}
            />
        </div>
        <div className="config-line">
            <p>禁用</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: '1',
                        label: '不禁用'
                    },
                    {
                        value: '2',
                        label: '禁用所有'
                    },
                    {
                        value: '3',
                        label: '禁用1-1'
                    }
                ]}
                value={disabled}
                exclusive
                onChange={clickDisabled}
            />
        </div>
        <div className="config-line">
            <p>详情</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={detail}
                exclusive
                onChange={clickDetail}
            />
        </div>
        <div className="config-line">
            <p>搜索</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={search}
                exclusive
                onChange={clickSearch}
            />
        </div>
        <div className="config-line">
            <p>分组范围</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'search',
                        label: '搜索区域'
                    },
                    {
                        value: 'list',
                        label: '列表区域'
                    },
                    {
                        value: 'searchList',
                        label: '列表+搜索'
                    }
                ]}
                value={groupRange}
                exclusive
                onChange={clickGroup}
            />
        </div>
        <div className="config-line">
            <p>选择提示</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={selectTip}
                exclusive
                onChange={clickSelectTip}
            />
        </div>

        <div style={{width: '100%', height: '500px'}}>
            <Selector
                key={key}
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                selectMode={selectMode}
                ctx={'demo'}
                url={'/selector/lazy/list'}
                isLazy={true}
                breadcrumbsHead={{
                    label: '上海派拉',
                    value: ''
                }}
                handNodeInfo={handNodeInfo}
                nodeMode={nodeMode}
                disabled={disabledMapping[disabled]}
                detail={detail}
                detailRender={detailRender}
                groupType={[
                    {
                        label: '组织',
                        value: 'org'
                    },
                    {
                        label: '用户',
                        value: 'user'
                    }
                ]}
                groupRange={groupRange}
                search={search}
                onSearch={onSearch}
                onSelect={selectTip ? onSelect : undefined}
                onChange={onchange}
            />
        </div>
    </>
)
`;

export const SelectorReqLazyPaginationDemo = `
import Selector from '@para-ui/core/Selector';
import {Confirm} from '@para-ui/core/Modal';
import {SelectorAnyJson} from '@para-ui/core/Selector/interface';
import {ToggleButtonGroup} from '@para-ui/core/ToggleButton';

const data: any = [
    {
        label: '1-1',
        key: '1-1',
        info: '11',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-1',
        parentId: '1-1-1',
        key: '1-1-1-1',
        info: '1111',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-1-1-2',
        parentId: '1-1-1',
        key: '1-1-1-2',
        info: '1112',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'org'
    },
    {
        label: '1-2',
        key: '1-2',
        info: '12',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-1',
        key: '1-2-1',
        parentId: '1-2',
        info: '121',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    },
    {
        label: '1-2-2',
        key: '1-2-2',
        parentId: '1-2',
        info: '122',
        img: '/asset/62fd7.png',
        subTitle: '副标题',
        tag: '标签',
        type: 'user'
    }
]
const disabledMapping: any = {
    '1': false,
    '2': true,
    '3': ['1-1']
}

const [val, setVal] = useState<any>([]);
const [nodeMode, setNodeMode] = useState<'leaf' | 'branch'>('leaf');
const [groupRange, setGroupRange] = useState<'search' | 'list' | 'searchList'>('search');
const [selectMode, setSelectMode] = useState<'check' | 'radio' | undefined>('check');
const [disabled, setDisabled] = useState<any>('1');
const [selectTip, setSelectTip] = useState<any>(false);
const [detail, setDetail] = useState<boolean>(true);
const [search, setSearch] = useState<boolean>(true);
const [key, setKey] = useState<any>('');

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

/** 点击节点模式 */
const clickNodeMode = (evt: React.MouseEvent, type: 'leaf' | 'branch') => {
    setNodeMode(type);
    setKey(Math.random());
}

/** 点击节点模式 */
const clickSelectMode = (evt: React.MouseEvent, type: 'check' | 'radio' | undefined) => {
    setSelectMode(type);
    setKey(Math.random());
}

/** 禁用 */
const clickDisabled = (evt: React.MouseEvent, type: any) => {
    setDisabled(type);
}

/** 处理节点信息 */
const handNodeInfo = (item: SelectorAnyJson) => {
    item.child = item.data.child;
    return item;
}

/** 详情 */
const clickDetail = (evt: React.MouseEvent, bol: boolean) => {
    setDetail(bol);
}

/** 渲染详情 */
const detailRender = async (item: SelectorAnyJson) => {
    await Delay(1000);
    return item.mainTitle;
}

/** 搜索 */
const clickSearch = (evt: React.MouseEvent, type: boolean) => {
    setSearch(type);
    setKey(Math.random());
}

/** 搜索事件 */
const onSearch = async (val: string) => {
    console.log(val);
    await Delay(1000);
    return {data: {data: {list: data}}};
}

/** 点击分组 */
const clickGroup = (evt: React.MouseEvent, type: 'search' | 'list' | 'searchList') => {
    setGroupRange(type);
    setKey(Math.random());
}

/** 选择提示 */
const clickSelectTip = (evt: React.MouseEvent, type: boolean) => {
    setSelectTip(type);
    setKey(Math.random());
}

const warnWithPromise = async () => {
    return await Confirm.warn({
        title: '提示',
        content: '是否选中当前数据',
    });
}

/** 选择事件 返回true不会触发onchange */
const onSelect = async (item: SelectorAnyJson | SelectorAnyJson[]) => {
    console.log(item, '选择事件')
    const bol = await warnWithPromise();
    return !bol;
}

return(
    <>
        <div className="config-line">
            <p>选择模式</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'check',
                        label: '复选'
                    },
                    {
                        value: 'radio',
                        label: '单选'
                    },
                    {
                        value: undefined,
                        label: '无'
                    }
                ]}
                value={selectMode}
                exclusive
                onChange={clickSelectMode}
            />
        </div>
        <div className="config-line">
            <p>节点渲染方式(只有初始化首次渲染生效)</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'leaf',
                        label: '叶子节点'
                    },
                    {
                        value: 'branch',
                        label: '分级节点'
                    }
                ]}
                value={nodeMode}
                exclusive
                onChange={clickNodeMode}
            />
        </div>
        <div className="config-line">
            <p>禁用</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: '1',
                        label: '不禁用'
                    },
                    {
                        value: '2',
                        label: '禁用所有'
                    },
                    {
                        value: '3',
                        label: '禁用1-1'
                    }
                ]}
                value={disabled}
                exclusive
                onChange={clickDisabled}
            />
        </div>
        <div className="config-line">
            <p>详情</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={detail}
                exclusive
                onChange={clickDetail}
            />
        </div>
        <div className="config-line">
            <p>搜索</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={search}
                exclusive
                onChange={clickSearch}
            />
        </div>
        <div className="config-line">
            <p>分组范围</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: 'search',
                        label: '搜索区域'
                    },
                    {
                        value: 'list',
                        label: '列表区域'
                    },
                    {
                        value: 'searchList',
                        label: '列表+搜索'
                    }
                ]}
                value={groupRange}
                exclusive
                onChange={clickGroup}
            />
        </div>
        <div className="config-line">
            <p>选择提示</p>
            <ToggleButtonGroup
                data={[
                    {
                        value: true,
                        label: '有'
                    },
                    {
                        value: false,
                        label: '无'
                    }
                ]}
                value={selectTip}
                exclusive
                onChange={clickSelectTip}
            />
        </div>
        <div style={{width: '100%', height: '500px'}}>
            <Selector
                key={key}
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                selectMode={selectMode}
                ctx={'demo'}
                url={'/selector/lazy/pagination/list'}
                isLazy={true}
                pagination={true}
                breadcrumbsHead={{
                    label: '上海派拉',
                    value: ''
                }}
                handNodeInfo={handNodeInfo}
                nodeMode={nodeMode}
                disabled={disabledMapping[disabled]}
                detail={detail}
                detailRender={detailRender}
                groupType={[
                    {
                        label: '组织',
                        value: 'org'
                    },
                    {
                        label: '用户',
                        value: 'user'
                    }
                ]}
                groupRange={groupRange}
                search={search}
                onSearch={onSearch}
                onSelect={selectTip ? onSelect : undefined}
                onChange={onchange}
            />
        </div>
    </>
)
`;

export const SelectorSearchDemo = `
import Selector from '@para-ui/core/Selector';
import {SearchFuncProps, SelectorAnyJson} from '@para-ui/core/Selector/interface';

const [val, setVal] = useState<any>([]);

/** 改变 */
const onchange = (val: any, node: any, rawData: any) => {
    setVal(val);
    console.log(val, node, rawData, 'onchange');
}

/** 处理节点信息 */
const handNodeInfo = (item: SelectorAnyJson) => {
    item.child = item.data.child;
    return item;
}

/** 渲染详情 */
const detailRender = async (item: SelectorAnyJson) => {
    await Delay(1000);
    return item.mainTitle;
}

/** 搜索事件 */
const onSearch = async (val: string, param: SearchFuncProps) => {
    const result: any = await Get({
        url: '/selector/lazy/pagination/list',
        ctx: 'demo',
        params: {
            parentId: val
        }
    })
    return result;
}

return(
    <>
        <div style={{width: '100%', height: '500px'}}>
            <Selector
                fieldConfig={{
                    img: 'img',
                    subTitle: 'subTitle',
                    tag: 'tag'
                }}
                value={val}
                ctx={'demo'}
                url={'/selector/lazy/pagination/list'}
                nodeMode={"leaf"}
                isLazy={true}
                pagination={true}
                breadcrumbsHead={{
                    label: '上海派拉',
                    value: ''
                }}
                handNodeInfo={handNodeInfo}
                detail={true}
                detailRender={detailRender}
                search={true}
                searchTrigger={"onEnter"}
                selectMode={"check"}
                //onSearch={onSearch}
                onChange={onchange}
            />
        </div>
    </>
)
`;
