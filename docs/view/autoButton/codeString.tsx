/**
* @author linhd
* @date 2024/8/12 17:19
* @description 超出自动按钮
*/
export const basicAutoButton = `
import AutoButton, {AutoButtonItemProps} from '@para-ui/core/AutoButton';
import Plus from "@para-ui/icons/Plus";

const list: AutoButtonItemProps[] = [
    {
        variant: 'contained',
        startIcon: <Plus />,
        children: '按钮名称',
        onClick: (option:any,evt:any)=>{console.log(option,evt);}
    },
    {
        variant: 'outlined',
        startIcon: <Plus />,
        children: '按钮名称',
        disabled: true,
        disabledTooltip: {
            title: '禁用提示'
        },
        onClick: (option: any,evt:any)=>{console.log(option,evt);}
    },
    {
        variant: 'outlined',
        startIcon: <Plus />,
        children: '按钮名称',
        onClick: (option:any,evt:any)=>{console.log(option,evt);}
    },
    {
        variant: 'outlined',
        startIcon: <Plus />,
        children: '按钮名称',
        onClick: (option:any,evt:any)=>{console.log(option,evt);}
    },
    {
        variant: 'outlined',
        startIcon: <Plus />,
        children: '按钮名称',
        onClick: (option:any,evt:any)=>{console.log(option,evt);},
        disabled: true,
        disabledTooltip: {
            title: '禁用提示'
        }
    }
];

return (
    <AutoButton list={list} />
);
`;

export const bathAutoButton = `
import AutoButton, {AutoButtonItemProps} from '@para-ui/core/AutoButton';
import Plus from "@para-ui/icons/Plus";

const list: AutoButtonItemProps[] = [
    {
        variant: 'contained',
        startIcon: <Plus />,
        children: '按钮名称',
        onClick: (option: any, evt: any) => {
            console.log(option, evt);
        }
    },
    {
        variant: 'outlined',
        startIcon: <Plus />,
        children: '按钮名称',
        disabled: true,
        disabledTooltip: {
            title: '禁用提示'
        },
        onClick: (option: any, evt: any) => {
            console.log(option, evt);
        }
    },
    {
        variant: 'outlined',
        startIcon: <Plus />,
        children: '按钮名称',
        disabled: true,
        popConfirmProps: {
            title: '这是标题',
            content: '这是内容文案，这是内容文案这是内容文案这是内容文案？',
            description: '这是描述文案这是描述文案',
            onOk: () => {
                console.log('确定')
            }
        },
        onClick: (option: any, evt: any) => {
            console.log(option, evt);
        }
    },
    {
        buttonType: 'split',
        buttonText: '批量',
        onClick: (option: any, evt: any) => {
            console.log(option, evt);
        },
        options: [
            {
                value: "1",
                label: "按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123按钮一123123",
                type: "1",
                popConfirmProps: {
                    title: '这是标题',
                    content: '这是内容文案，这是内容文案这是内容文案这是内容文案？',
                    description: '这是描述文案这是描述文案',
                    onOk: () => {
                        console.log(123)
                    }
                },
            },
            {
                value: "2",
                label: "按钮二",
                type: "2",
                disabled: true,
                disabledTooltip: {
                    title: '禁用提示'
                }
            },
            {
                value: "3",
                label: "按钮三",
                type: "3"
            }
        ]
    },
    {
        variant: 'outlined',
        startIcon: <Plus />,
        children: '按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称按钮名称',
        onClick: (option: any, evt: any) => {
            console.log(option, evt);
        }
    }
]

return (
    <AutoButton list={list} moreProps={{buttonType: 'icon'}}/>
);
`;
