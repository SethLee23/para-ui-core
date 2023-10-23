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

return(
    <>
        <OperateBtn size={"small"} list={list} />
        <br />
        <OperateBtn size={"medium"} list={list} />
        <br />
        <OperateBtn size={"large"} list={list} />
    </>
)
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

return(
    <>
        <OperateBtn list={list} onClick={clickBtn} />
    </>
)
`;

export const loadingOperateBtn = `
import OperateBtn,{OperateBtnListProps} from '@para-ui/core/OperateBtn';
const [loadingMapping, setLoadingMapping] = useState<any>({
    view: false
});

const list: OperateBtnListProps[] = [
    {
        key: 'edit',
        label: '编辑',
        icon: <EditOutline />,
        onClick: async (item: OperateBtnListProps) => {
            const reslut: boolean = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    resolve(false);
                }, 2000)
            })
            return reslut;
        }
    },
    {
        key: 'view',
        label: '查看',
        icon: <BlacklistAudit />
    },
    {
        key: 'del',
        label: '删除',
        icon: <Delete />,
        danger: true
    },
    {
        key: 'clean',
        label: '清理',
        icon: <Accelerate />
    }
]

const clickBtn = async (item: OperateBtnListProps) => {
    if (item.key === 'view') {
        setLoadingMapping({
            view: true
        })
        setTimeout(() => {
            setLoadingMapping({
                view: false
            })
        }, 1000)
        return;
    }
    const reslut: boolean = await new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(false);
        }, 2000)
    })
    return reslut;
}

return(
    <>
        <OperateBtn
        list={list}
        onClick={clickBtn}
        loadingMapping={loadingMapping}
        />
    </>
)
`;
