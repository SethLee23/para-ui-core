/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicCard = `
import Card, {CardItemProps} from '@para-ui/core/Card';

const [list, setList] = useState<CardItemProps[]>([
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
        }
    ]);


return (
    <Card list={list} backgroundImage={'url(./cardBg.png)'} width={'300px'} height={'140px'} />
);
`;

export const lineNumCard = `
import Card, {CardItemProps} from '@para-ui/core/Card';

const [list, setList] = useState<CardItemProps[]>([
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
        }
    ]);

return (
    <Card list={list} border lineNum={4}/>
);
`;

export const lineResizeCard = `
import Card, {CardItemProps} from '@para-ui/core/Card';

const [list, setList] = useState<CardItemProps[]>([
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
        }
    ]);

const lineNum = [
    {
        width: 200,
        size: 1
    },
    {
        width: 400,
        size: 2
    },
    {
        width: 600,
        size: 3
    },
    {
        width: 800,
        size: 4
    }
];

return (
    <Card list={list} lineNum={lineNum} boxShadow style={{padding: '10px'}}/>
);
`;

export const scrollCard = `
import Card, {CardItemProps} from '@para-ui/core/Card';
import {Delay} from '@paraview/lib';

const [list, setList] = useState<CardItemProps[]>([
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
        },
        {
            render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
        }
    ]);

const lineNum = [
    {
        width: 200,
        size: 1
    },
    {
        width: 400,
        size: 2
    },
    {
        width: 600,
        size: 3
    },
    {
        width: 800,
        size: 4
    }
];

const onMore = async () => {
    await Delay(2000);
    setList((pre)=>{
        return [
            ...pre,
            ...[
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片</div>
                },
                {
                    render: <div style={{padding: '10px'}}>卡片卡片卡片卡片卡片卡片卡片</div>
                }
            ]
        ]
    });
};

return (
    <div style={{height: '500px', width: '100%'}}>
        <Card list={list} border boxShadow lineNum={lineNum} onMore={onMore} showMore={true}/>
    </div>
);
`;
