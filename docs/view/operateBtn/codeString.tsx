/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicOperateBtn = `
import OperateBtn,{OperateBtnListProps} from '@para-ui/core/OperateBtn';

const list: OperateBtnListProps[] = [
    {
        label: '编辑',
        icon: <EditOutline />,
        onClick: (item: OperateBtnListProps) => {
            console.log(item)
        }
    },
    {
        label: '查看',
        disabled: true,
        icon: <BlacklistAudit />
    },
    {
        label: '删除',
        icon: <Delete />,
        danger: true
    },
    {
        label: '清理',
        icon: <Accelerate />
    },
    {
        label: '清理清理清理清理清理',
        icon: <Accelerate />
    },
    {
        label: '清理禁用',
        disabled: true,
        icon: <Accelerate />
    },
    {
        label: '清理',
        danger: true,
        icon: <Accelerate />
    }
];

<OperateBtn size={"small"} list={list} />
<br />
<OperateBtn size={"medium"} list={list} />
<br />
<OperateBtn size={"large"} list={list} />
`;

export const clickOperateBtn = `
import OperateBtn,{OperateBtnListProps} from '@para-ui/core/OperateBtn';

const list: OperateBtnListProps[] = [
    {
        label: '编辑',
        icon: <EditOutline />,
        onClick: (item: OperateBtnListProps) => {
            console.log(item)
        }
    },
    {
        label: '查看',
        disabled: true,
        icon: <BlacklistAudit />
    },
    {
        label: '删除',
        icon: <Delete />,
        danger: true
    },
    {
        label: '清理',
        icon: <Accelerate />
    },
    {
        label: '清理清理清理清理清理',
        icon: <Accelerate />
    },
    {
        label: '清理禁用',
        disabled: true,
        icon: <Accelerate />
    },
    {
        label: '清理',
        danger: true,
        icon: <Accelerate />
    }
]

const clickBtn = (item: OperateBtnListProps) => {
    console.log(item, 'clickBtn')
}

<OperateBtn list={list} onClick={clickBtn} />
`;
