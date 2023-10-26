/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicSelect = `
import Select from '@para-ui/core/Select';
import ButtonGroup from '@para-ui/core/ButtonGroup';

const [size, setSize] = useState<any>('large');
const [allowClear, setAllowClear] = useState<boolean>(false);

const list: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: 'casd234gg___gg',
        value: 'casd234gg___gg'
    },
    {
        label: 'casd434',
        value: 'casd434'
    },
    {
        label: '选项三3',
        value: '选项三3',
        children: [
            {
                label: '选项三3-1',
                value: '选项三3-1',
            },
            {
                label: '选项三3-2',
                value: '选项三3-2',
            },
            {
                label: '选项三3-3',
                value: '选项三3-3',
            }
        ]
    },
    {
        label: '选项三4',
        value: '选项三4',
        children: [
            {
                label: '选项三4-1',
                value: '选项三4-1',
            },
            {
                label: '选项三4-2',
                value: '选项三4-2',
            },
            {
                label: '选项三4-3',
                value: '选项三4-3',
            }
        ]
    }
];

const clickBtnSize = (item: any) => {
    setSize(item.value)
}

return(
    <>
        <div style={{marginBottom: '20px'}}>
            <ButtonGroup
                mode={'text'}
                onClick={clickBtnSize}
                data={[
                    /*{
                        text: '小(small)',
                        value: 'small'
                    },*/
                    {
                        text: '中(medium)',
                        value: 'medium'
                    },
                    {
                        text: '大(large)',
                        value: 'large'
                    },
                ]}
            />
        </div>
        <div style={{marginBottom: '20px'}}>
            <ButtonGroup
                mode={'text'}
                onClick={clickBtnClean}
                data={[
                    {
                        text: '清空',
                        value: 'true'
                    },
                    {
                        text: '无清空',
                        value: 'false'
                    }
                ]}
            />
        </div>
        <div className="paraui-select-demo-item">
            <h3>单选</h3>
            <Select
                label={'下拉框'}
                placeholder={'请选择'}
                list={list}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(超出换行)'}
                placeholder={'请选择'}
                list={list}
                overLine={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(必填)'}
                placeholder={'请选择'}
                list={list}
                required={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(禁用)'}
                placeholder={'请选择'}
                list={list}
                disabled={true}
                disabledTooltip={{title: '禁用提示'}}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(禁用)'}
                placeholder={'请选择'}
                list={list}
                value={'选项3-1'}
                disabledTooltip={{title: '禁用提示'}}
                disabled={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(错误)'}
                placeholder={'请选择'}
                list={list}
                error={true}
                helperText={'请选择'}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框'}
                placeholder={'请选择'}
                list={list}
                size={size}
                labelTooltip={{
                    tooltip: '帮助提示'
                }}
                allowClear={allowClear}
            />
        </div>
        <div className="paraui-select-demo-item">
            <h3>多选</h3>
            <Select
                label={'下拉框'}
                placeholder={'请选择'}
                list={list}
                multiple={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(超出换行)'}
                placeholder={'请选择'}
                list={list}
                overLine={true}
                multiple={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(必填)'}
                placeholder={'请选择'}
                list={list}
                required={true}
                multiple={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(禁用)'}
                placeholder={'请选择'}
                list={list}
                disabled={true}
                disabledTooltip={{title: '禁用提示'}}
                multiple={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(禁用)'}
                placeholder={'请选择'}
                list={list}
                value={['选项三3-1']}
                disabledTooltip={{title: '禁用提示'}}
                disabled={true}
                multiple={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框(错误)'}
                placeholder={'请选择'}
                list={list}
                error={true}
                helperText={'请选择'}
                multiple={true}
                size={size}
                allowClear={allowClear}
            />
            <Select
                label={'下拉框'}
                placeholder={'请选择'}
                list={list}
                multiple={true}
                size={size}
                labelTooltip={{
                    tooltip: '帮助提示'
                }}
                allowClear={allowClear}
            />
        </div>
    </>
)
`;

export const searchSelect = `
import Select from '@para-ui/core/Select';

const [valueCheck, setValueCheck] = useState<any>([]);
const [valueRadio, setValueRadio] = useState<any>('');

const list: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: 'casd234gg___gg',
        value: 'casd234gg___gg'
    },
    {
        label: 'casd434',
        value: 'casd434'
    },
    {
        label: '选项三3',
        value: '选项三3',
        children: [
            {
                label: '选项三3-1',
                value: '选项三3-1',
            },
            {
                label: '选项三3-2',
                value: '选项三3-2',
            },
            {
                label: '选项三3-3',
                value: '选项三3-3',
            }
        ]
    },
    {
        label: '选项三4',
        value: '选项三4',
        children: [
            {
                label: '选项三4-1',
                value: '选项三4-1',
            },
            {
                label: '选项三4-2',
                value: '选项三4-2',
            },
            {
                label: '选项三4-3',
                value: '选项三4-3',
            }
        ]
    }
];

const list1: any[] = [
    {
        label: '选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1选项一1',
        value: 1
    },
    {
        label: 'casd234',
        value: 'casd234'
    },
    {
        label: 'casd434',
        value: 'casd434'
    },
];

const changeRadio = (val: any, e: any) => {
    setValueRadio(val);
}

const changeCheck = (val: any, e: any) => {
    setValueCheck(val);
}

const fetchSuggestions = (val: string, cb: Function) => {
    const data: any[] = [];
    for (let i = 0, l = list1.length; i < l; i++) {
        const item = list1[i];
        if ((item.value.toString()).indexOf(val) !== -1) data.push(item);
    }
    setTimeout(() => {
        cb(data);
    }, 1000)
}

return (
    <>
        <div className="paraui-select-demo-item">
            <h3>单选</h3>
            <Select
                label="下拉框(搜索框在下拉里面)"
                placeholder="请选择"
                list={list}
                value={valueRadio}
                onChange={changeRadio}
                search={true}
            />
            <Select
                label="下拉框(搜索框在文本框里面)"
                placeholder="请选择"
                list={list}
                value={valueRadio}
                onChange={changeRadio}
                search={true}
                searchModel={"outside"}
            />
            <Select
                label="下拉框(搜索框在下拉里面)(自定义)"
                placeholder="请选择"
                list={list1}
                value={valueRadio}
                onChange={changeRadio}
                search={true}
                fetchSuggestions={fetchSuggestions}
            />
        </div>
        <div className="paraui-select-demo-item">
            <h3>多选</h3>
            <Select
                label="下拉框(搜索框在下拉里面)"
                placeholder="请选择"
                list={list}
                value={valueCheck}
                onChange={changeCheck}
                search={true}
                multiple={true}
            />
            <Select
                label="下拉框(搜索框在文本框里面,默认超出换行)"
                placeholder="请选择"
                list={list}
                value={valueCheck}
                onChange={changeCheck}
                search={true}
                searchModel={"outside"}
                multiple={true}
            />
            <Select
                label="下拉框(搜索框在下拉里面)(自定义)"
                placeholder="请选择"
                list={list}
                value={valueCheck}
                onChange={changeCheck}
                search={true}
                multiple={true}
                fetchSuggestions={fetchSuggestions}
            />
        </div>
    </>
)


`;

export const customSelect = `
import Select from '@para-ui/core/Select';
import CloseIcon from "@para-ui/icons/Close";

const list: any[] = [
    {
        label: <div style={{color: 'rgba(46,101,230,1)'}}>选项1</div>,
        value: 'rgba(46,101,230,1)',
        bg: 'rgba(46,101,230,0.2)'
    },
    {
        label: <div style={{color: 'rgba(134,50,245,1)'}}>选项2</div>,
        value: 'rgba(134,50,245,1)',
        bg: 'rgba(134,50,245,0.2)'
    },
    {
        label: <div style={{color: 'rgba(244,66,66,1)'}}>选项3</div>,
        value: 'rgba(244,66,66,1)',
        bg: 'rgba(244,66,66,0.2)',
    },
    {
        label: <div style={{color: 'rgba(255,147,38,1)'}}>选项4</div>,
        value: 'rgba(255,147,38,1)',
        bg: 'rgba(255,147,38,0.2)'
    }
];

return (
    <>
        <div className="paraui-select-demo-item">
        <Select
            label={'下拉框（自定义下拉）'}
            placeholder={'请选择'}
            list={list}
        />
        </div>
        <div className="paraui-select-demo-item">
            <Select
                label={'下拉框（自定义下拉）'}
                placeholder={'请选择'}
                list={list}
                multiple={true}
                overLine={true}
                className={'custom-select-multiple'}
                renderContent={(item: any, type: boolean | 'more') => {
                    if (type === false) {
                        return <span style={{
                            background: item.bg,
                            padding: '0 10px',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <span>{item.label}</span>
                            <CloseIcon style={{color: item.value, marginLeft: '4px'}} />
                        </span>
                    }
                }}
            />
        </div>
    </>
)



// <style>
// .custom-select-multiple {
//     .check-select-content-item {
//       &.check-select-content-item-select{
//         padding: 0 !important;
//         background: transparent !important;
//       }

//       & > span {
//         max-width: 100% !important;
//         border-radius: 4px;
//       }

//       & > svg {
//         display: none;
//       }
//     }
// }
// </style>

`;
