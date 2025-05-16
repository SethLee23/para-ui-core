/**
 * @author lhq
 * @date 2023/3/21 2:04 PM
 * @description 源码字符串
 */
export const basicDynamicMultiBox = `
import ArrowRight from "@para-ui/icons/ArrowRight";
import DynamicMultiBox from '@para-ui/core/DynamicMultiBox';
import {IConfig, IErrors, IValueList} from "@para-ui/core/DynamicMultiBox/interface";

    const selectList = [
        {label: '编码', value: 'code'},
        {label: '备注', value: 'remark'},
        {label: '中文', value: 'chinese'},
        {label: '英文', value: 'english'},
        {label: '名字', value: 'username'},
        {label: '年龄', value: 'age'},
        {label: '电话', value: 'phone'},
        {
            label: '邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱',
            value: 'email'
        },
    ]
    const [valueArr, setValueArr] = useState<IValueList[]>([
        { id: '1',iamProperty: 'code', tableProperty: 'code' },
        { id: '2',iamProperty: 'remark', tableProperty: 'remark' },
        { id: '3',iamProperty: 'chinese', tableProperty: 'chinese' },
        { id: '4',iamProperty: 'english', tableProperty: 'english' },
        { id: '5',iamProperty: 'username', tableProperty: 'username' },
        { id: '6',iamProperty: 'age', tableProperty: 'age' },
        { id: '7',iamProperty: 'phone', tableProperty: 'phone' },
        { id: '8',iamProperty: 'email', tableProperty: 'email' },
    ]);
    const [errors, setErrors] = useState<IErrors[]>([
        { id: '1',iamProperty: '', tableProperty: '' },
        { id: '2',iamProperty: '', tableProperty: '' },
        { id: '3',iamProperty: '', tableProperty: '' },
        { id: '4',iamProperty: '', tableProperty: '' },
        { id: '5',iamProperty: '', tableProperty: '' },
        { id: '6',iamProperty: '', tableProperty: '' },
        { id: '7',iamProperty: '', tableProperty: '' },
        { id: '8',iamProperty: '', tableProperty: '' },
    ])
    
    const [config, setConfig] = useState<IConfig[]>([
        {
            name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
            isDisabled: (rowIndex: number, name: string, valueList: IValueList) => {
                let rowValue = valueList && valueList[rowIndex] && valueList[rowIndex][name];
                let values: string[] = ['code', 'remark', 'chinese', 'english']
                return name === 'iamProperty' && values.includes(rowValue);
            },
            labelProps: {
                tooltip: '123'
            }
        },
        {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
    ]);
    
    const onChange = (valueList: IValueList[]) => {
        setValueArr(valueList)
    }

    const onAdd = (valueList: IValueList[]) => {
        setValueArr(valueList)
    }

    const onDelete = (valueList: IValueList[]) => {
        setValueArr(valueList)
    }

    return (
        <DynamicMultiBox
            config={config}
            valueList={valueArr}
            onChange={onChange}
            onAdd={onAdd}
            onDelete={onDelete}
            errors={errors}
            icon={<div className={'arrow-right'}><ArrowRight /></div>}
            isSort={true}
            checkedValue={[]}
        />
    )
    // .arrow-right {
    //     display: flex;
    //     align-items: center;
    //     justify-content: center;
    //     background: rgba(171,176,185,0.12);
    //     border-radius: 4px;
    //     width: 36px;
    //     height: 36px;
    //     svg {
    //       color: #2e3743;
    //     }
    //   }
`;

export const basicDynamicMultiBox2 = `
import DynamicMultiBox from '@para-ui/core/DynamicMultiBox';
import {IConfig, IErrors, IValueList} from "@para-ui/core/DynamicMultiBox/interface";

    const selectList = [
        {label: '编码', value: 'code'},
        {label: '备注', value: 'remark'},
        {label: '中文', value: 'chinese'},
        {label: '英文', value: 'english'},
        {label: '名字', value: 'username'},
        {label: '年龄', value: 'age'},
        {label: '电话', value: 'phone'},
        {
            label: '邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱',
            value: 'email'
        },
    ]
    
    const configList: IConfig[] = [
        {name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,},
        {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
        {name: 'test1', inputType: 'TextField', label: '测试1'},
        {name: 'test2', inputType: 'Select', label: '测试2', list: selectList},
        {name: 'test3', inputType: 'InputNumber', label: '测试3'},
    ]
    
    const [valueArr, setValueArr] = useState<IValueList[]>([
        { id: '1',iamProperty: 'code', tableProperty: 'code' },
        { id: '2',iamProperty: 'remark', tableProperty: 'remark' },
        { id: '3',iamProperty: 'chinese', tableProperty: 'chinese' },
        { id: '4',iamProperty: 'english', tableProperty: 'english' },
        { id: '5',iamProperty: 'username', tableProperty: 'username' },
        { id: '6',iamProperty: 'age', tableProperty: 'age' },
        { id: '7',iamProperty: 'phone', tableProperty: 'phone' },
        { id: '8',iamProperty: 'email', tableProperty: 'email' },
    ]);
    
    const [errors, setErrors] = useState<IErrors[]>([
        { id: '1',iamProperty: '', tableProperty: '' },
        { id: '2',iamProperty: '', tableProperty: '' },
        { id: '3',iamProperty: '', tableProperty: '' },
        { id: '4',iamProperty: '', tableProperty: '' },
        { id: '5',iamProperty: '', tableProperty: '' },
        { id: '6',iamProperty: '', tableProperty: '' },
        { id: '7',iamProperty: '', tableProperty: '' },
        { id: '8',iamProperty: '', tableProperty: '' },
    ])
    
    const [config, setConfig] = useState<IConfig[]>([
        {
            name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
        },
        {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
        {name: 'test2', inputType: 'TextField', label: '测试1'},
        {name: 'test2', inputType: 'Select', label: '测试2', list: selectList},
        {name: 'test2', inputType: 'InputNumber', label: '测试3'},

    ]);

    const [checkedValue, setCheckedValue] = useState<string[]>([])
    const onChange = (valueList: IValueList[]) => {
        setValueArr(valueList);
    }

    const onAdd = (valueList: IValueList[]) => {
        setValueArr(valueList);
    }

    const onDelete = (valueList: IValueList[]) => {
        setValueArr(valueList)
    }

    const onSort = (newValueList: IValueList[]) => {
        setValueArr(newValueList)
    }

    const onFilter = (data: IFilterParams) => {
        const { name, checkedVal = [],valueList = [] ,errors = []} = data;
        setCheckedValue(checkedVal)
        setValueArr(valueList)
    }
    return (
        <DynamicMultiBox
            config={configList}
            valueList={valueArr}
            onChange={onChange}
            onAdd={onAdd}
            onDelete={onDelete}
            errors={errors}
            isSort={true}
            isFilter={true}
            onSort={onSort}
            onFilter={onFilter}
            checkedValue={checkedValue}
            deleteDisable={['1']}
        />
    );
`

export const basicDynamicMultiBox3 = `
import ArrowRight from "@para-ui/icons/ArrowRight";
import DynamicMultiBox from '@para-ui/core/DynamicMultiBox';
import {IConfig, IErrors, IValueList} from "@para-ui/core/DynamicMultiBox/interface";

    const selectList = [
        {label: '编码', value: 'code'},
        {label: '备注', value: 'remark'},
        {label: '中文', value: 'chinese'},
        {label: '英文', value: 'english'},
        {label: '名字', value: 'username'},
        {label: '年龄', value: 'age'},
        {label: '电话', value: 'phone'},
        {
            label: '邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱邮箱',
            value: 'email'
        }
    ];
    const [valueArr, setValueArr] = useState<IValueList[]>([
        { id: '1',iamProperty: 'code', tableProperty: 'code' },
        { id: '2',iamProperty: 'remark', tableProperty: 'remark' },
        { id: '3',iamProperty: 'chinese', tableProperty: 'chinese' },
        { id: '4',iamProperty: 'english', tableProperty: 'english' },
        { id: '5',iamProperty: 'username', tableProperty: 'username' },
        { id: '6',iamProperty: 'age', tableProperty: 'age' },
        { id: '7',iamProperty: 'phone', tableProperty: 'phone' },
        { id: '8',iamProperty: 'email', tableProperty: 'email' }
    ]);
    const [errors, setErrors] = useState<IErrors[]>([
        { id: '1',iamProperty: '', tableProperty: '' },
        { id: '2',iamProperty: '', tableProperty: '' },
        { id: '3',iamProperty: '', tableProperty: '' },
        { id: '4',iamProperty: '', tableProperty: '' },
        { id: '5',iamProperty: '', tableProperty: '' },
        { id: '6',iamProperty: '', tableProperty: '' },
        { id: '7',iamProperty: '', tableProperty: '' },
        { id: '8',iamProperty: '', tableProperty: '' }
    ]);
    
    const [config, setConfig] = useState<IConfig[]>([
        {
            name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
            isDisabled: (rowIndex: number, name: string, valueList: IValueList) => {
                let rowValue = valueList && valueList[rowIndex] && valueList[rowIndex][name];
                let values: string[] = ['code', 'remark', 'chinese', 'english'];
                return name === 'iamProperty' && values.includes(rowValue);
            },
            otherProps: (rowIndex: number, name: string, valueList: IValueList)=> {
                if(rowIndex === 1) return {disabledTooltip: { title: '禁用提示每一行' }};
                return {};
            },
            disabledTooltip: {title: '禁用提示'},
            labelProps: {
                tooltip: '123'
            }
        },
        {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList}
    ]);
    
    const onChange = (valueList: IValueList[]) => {
        setValueArr(valueList);
    };

    const onAdd = (valueList: IValueList[]) => {
        setValueArr(valueList);
    };

    const onDelete = (valueList: IValueList[]) => {
        setValueArr(valueList);
    };

    return (
        <DynamicMultiBox
            config={config}
            valueList={valueArr}
            onChange={onChange}
            onAdd={onAdd}
            onDelete={onDelete}
            errors={errors}
            icon={<div className={'arrow-right'}><ArrowRight /></div>}
            isSort={true}
            checkedValue={[]}
            disabledAdd={true}
            disabledAddTooltip={{title: '禁用提示'}}
        />
    );
    // .arrow-right {
    //     display: flex;
    //     align-items: center;
    //     justify-content: center;
    //     background: rgba(171,176,185,0.12);
    //     border-radius: 4px;
    //     width: 36px;
    //     height: 36px;
    //     svg {
    //       color: #2e3743;
    //     }
    //   }
`;

export const basicDynamicMultiBoxWithButtons = `
import DynamicMultiBox from '@para-ui/core/DynamicMultiBox';
import {IConfig, IErrors, IValueList} from "@para-ui/core/DynamicMultiBox/interface";
import Edit from '@para-ui/icons/Edit';
import ViewF from '@para-ui/icons/ViewF';
import DownloadFile from '@para-ui/icons/DownloadFile';

const selectList = [
    {label: '编码', value: 'code'},
    {label: '备注', value: 'remark'},
    {label: '中文', value: 'chinese'},
    {label: '英文', value: 'english'},
    {label: '名字', value: 'username'},
    {label: '年龄', value: 'age'},
    {label: '电话', value: 'phone'},
    {label: '邮箱', value: 'email'}
];

const [valueArr, setValueArr] = useState<IValueList[]>([
    { id: '1', iamProperty: 'code', tableProperty: 'code' },
    { id: '2', iamProperty: 'remark', tableProperty: 'remark' },
    { id: '3', iamProperty: 'chinese', tableProperty: 'chinese' },
    { id: '4', iamProperty: 'english', tableProperty: 'english' }
]);

const [config, setConfig] = useState<IConfig[]>([
    {
        name: 'iamProperty', 
        inputType: 'Select', 
        isFixed: true, 
        label: 'IAM系统内属性', 
        list: selectList
    },
    {
        name: 'tableProperty', 
        inputType: 'Select', 
        isFixed: true, 
        label: '上传表格属性', 
        list: selectList
    }
]);

const onChange = (valueList: IValueList[]) => {
    setValueArr(valueList);
};

const onAdd = (valueList: IValueList[]) => {
    setValueArr(valueList);
};

const onDelete = (valueList: IValueList[]) => {
    setValueArr(valueList);
};

return (
    <DynamicMultiBox
        config={config}
        valueList={valueArr}
        onChange={onChange}
        onAdd={onAdd}
        onDelete={onDelete}
        isSort={true}
        deleteDisable={['1']}
        operationButtons={[
            {
                key: 'edit',
                icon: <Edit />,
                onClick: (rowIndex, item, valueList) => {
                    // 处理编辑点击
                    console.log('编辑第' + (rowIndex + 1) + '行');
                },
                tooltip: {
                    title: '编辑'
                },
                order: 0 // 放在删除按钮之前
            },
            {
                key: 'view',
                icon: <ViewF />,
                onClick: (rowIndex, item, valueList) => {
                    // 处理查看点击
                    console.log('查看第' + (rowIndex + 1) + '行');
                },
                order: 1 // 放在删除按钮和排序按钮之间
            },
            {
                key: 'download',
                icon: <DownloadFile />,
                onClick: (rowIndex, item, valueList) => {
                    // 处理下载点击
                    console.log('下载第' + (rowIndex + 1) + '行');
                },
                disabled: (rowIndex) => rowIndex === 0, // 第一行禁用下载按钮
                tooltip: {
                    title: '下载'
                },
                order: 2 // 放在排序按钮之后
            }
        ]}
    />
);
`;
