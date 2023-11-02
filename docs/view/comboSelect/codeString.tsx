/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const tableCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {TableProps, SelectedOptions} from '@para-ui/core/ComboSelect/interface';

const [value, setValue] = React.useState<SelectedOptions>([]);

const onChange = (opts: any) => {
    console.log('onChange:::', opts);
    setValue(opts);
};

const getTableData = () => {
    const data = [];
    for (let i = 0; i < 10; i++) {
        data.push({title: \`para-ui-\${i}\`, address: '上海', key: i + ''});
    }
    return data;
};

const tableProps: TableProps = {
    headData: [
        {
            name: 'name',
            label: '名称',
            selected: true,
            width: '200px'
        },
        {
            name: 'sex',
            label: '性别',
            selected: true,
            filter: true,
            enums: [
                {
                    displayName: '男',
                    value: 1
                },
                {
                    displayName: '女',
                    value: 0
                }
            ]
        },
        {
            name: 'address',
            label: '地址',
            selected: true,
        }
    ]
};

return(
    <>
        <ComboSelect
            mode={'table'}
            allowClear={true}
            ctx={'demo'}
            url={'/list/all'}
            TableProps={tableProps}
            value={value}
            onChange={onChange}
            showSearch={true}
            replaceFields={{key: 'key', title: 'name'}}
            paramsCallback={(params: any) => {
                params.keyword = params.searchKey || '';
                delete params.searchKey;
                return params;
            }}
        />
    </>
)


`;

export const treeCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {TreeProps, SelectedOptions} from '@para-ui/core/ComboSelect/interface';

const [value, setValue] = React.useState<SelectedOptions>([]);

const onChange = (opts: any) => {
    console.log('onChange:::', opts);
    setValue(opts);
};

const treeData = [
    {
        title: '0-0',
        key: '0-0',
        children: [
            {
                title: '0-0-0',
                key: '0-0-0',
                children: [
                    {title: '0-0-0-0', key: '0-0-0-0'},
                    {title: '0-0-0-1', key: '0-0-0-1'},
                    {title: '0-0-0-2', key: '0-0-0-2'},
                ],
            }
        ]
    },
    {
        title: '0-1',
        key: '0-1',
        children: [
            {title: '0-1-0-0', key: '0-1-0-0'},
            {title: '0-1-0-1', key: '0-1-0-1'},
            {title: '0-1-0-2', key: '0-1-0-2'},
        ],
    },
    {
        title: '0-2',
        key: '0-2',
    }
];

const treeProps: TreeProps = {
    treeData,
    checkStrictly: true
};

return(
    <>
        <ComboSelect
            mode={'tree'}
            allowClear={true}
            TreeProps={treeProps}
            value={value}
            onChange={onChange}
        />
    </>
)
`;

export const listCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {SelectedOptions} from '@para-ui/core/ComboSelect/interface';

const [value, setValue] = React.useState<SelectedOptions>([]);

const onChange = (opts: any) => {
    console.log('onChange:::', opts);
    setValue(opts);
};

const listData = [
    {
        title: '弹出一个下拉菜单给用户选择操作，用于代替原生的选择给用户选择操作，用于代替原生的选择给用户选择操作',
        key: '0-0',
    },
    {
        title: '0-1',
        key: '0-1'
    },
    {
        title: '0-2',
        key: '0-2',
    },
    {
        title: '0-3',
        key: '0-3',
    },
    {
        title: '0-4',
        key: '0-4',
    },
    {
        title: '0-5',
        key: '0-5',
    },
    {
        title: '0-6',
        key: '0-6',
    }
];

return(
    <>
        <ComboSelect
            mode={'list'}
            allowClear={true}
            
            ctx={'demo'}
            url={'/test'}
            replaceFields={{key: 'id', title: 'name'}}
            value={value}
            onChange={onChange}
        />
    </>
)


`;

export const radioTableCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {TableProps, SelectedOptions} from '@para-ui/core/ComboSelect/interface';

const [value, setValue] = React.useState<SelectedOptions>([]);

const onChange = (opts: any) => {
    console.log('onChange:::', opts);
    setValue(opts);
};

const getTableData = () => {
    const data = [];
    for (let i = 0; i < 10; i++) {
        data.push({title: \`para-ui-\${i}\`, address: '上海', key: i + ''});
    }
    return data;
};

const tableProps: TableProps = {
    headData: [
        {
            name: 'title',
            label: '名称',
            selected: true,
            width: '200px'
        },
        {
            name: 'address',
            label: '地址',
            selected: true,
            width: '200px'
        }
    ],
    data: getTableData()
};

return(
    <>
        <ComboSelect
            mode={'table'}
            checkable={false}
            allowClear={true}
            TableProps={tableProps}
            value={value}
            onChange={onChange}
            showSearch={true}
        />
    </>
    )
`;

export const radioTreeCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {TreeProps, SelectedOptions} from '@para-ui/core/ComboSelect/interface';

const [value, setValue] = React.useState<SelectedOptions>([]);

const onChange = (opts: any) => {
    console.log('onChange:::', opts);
    setValue(opts);
};

const treeData = [
    {
        title: '0-0',
        key: '0-0',
        children: [
            {
                title: '0-0-0',
                key: '0-0-0',
                children: [
                    {title: '0-0-0-0', key: '0-0-0-0'},
                    {title: '0-0-0-1', key: '0-0-0-1'},
                    {title: '0-0-0-2', key: '0-0-0-2'},
                ],
            }
        ]
    },
    {
        title: '0-1',
        key: '0-1',
        children: [
            {title: '0-1-0-0', key: '0-1-0-0'},
            {title: '0-1-0-1', key: '0-1-0-1'},
            {title: '0-1-0-2', key: '0-1-0-2'},
        ],
    },
    {
        title: '0-2',
        key: '0-2',
    }
];

const treeProps: TreeProps = {
    treeData
};

return(
    <>
        <ComboSelect
            mode={'tree'}
            checkable={false}
            allowClear={true}
            TreeProps={treeProps}
            value={value}
            onChange={onChange}
        />
    </>
)
`;

export const radiosListCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {SelectedOptions} from '@para-ui/core/ComboSelect/interface';

const [value, setValue] = React.useState<SelectedOptions>([]);

const onChange = (opts: any) => {
    console.log('onChange:::', opts);
    setValue(opts);
};

const listData = [
    {
        title: '0-0',
        key: '0-0',
    },
    {
        title: '0-1',
        key: '0-1'
    },
    {
        title: '0-2',
        key: '0-2',
    },
    {
        title: '0-3',
        key: '0-3',
    },
    {
        title: '0-4',
        key: '0-4',
    },
    {
        title: '0-5',
        key: '0-5',
    },
    {
        title: '0-6',
        key: '0-6',
    }
];

return(
    <>
        <ComboSelect
            mode={'list'}
            checkable={false}
            allowClear={true}
            TreeProps={{
                treeData: listData
            }}
            value={value}
            onChange={onChange}
        />
    </>
)
`;

export const defaultValueCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {SelectedOptions} from '@para-ui/core/ComboSelect/interface';

const treeData = [
    {
        title: '0-0',
        key: '0-0',
        children: [
            {
                title: '0-0-0',
                key: '0-0-0',
                children: [
                    {title: '0-0-0-0', key: '0-0-0-0'},
                    {title: '0-0-0-1', key: '0-0-0-1'},
                    {title: '0-0-0-2', key: '0-0-0-2'},
                ],
            }
        ]
    },
    {
        title: '0-1',
        key: '0-1',
        children: [
            {title: '0-1-0-0', key: '0-1-0-0'},
            {title: '0-1-0-1', key: '0-1-0-1'},
            {title: '0-1-0-2', key: '0-1-0-2'},
        ],
    },
    {
        title: '0-2',
        key: '0-2',
    }
];

const defaultValue: SelectedOptions = [
    {
        key: '0-0',
        label: '0-0'
    },
    {
        key: '0-1',
        label: '0-1'
    },
    {
        key: '0-2',
        label: '0-2'
    }
];

return(
    <>
        <ComboSelect
            mode={'tree'}
            TreeProps={{
                treeData,
                checkStrictly: true
            }}
            value={defaultValue}
        />
    </>
)
`;

export const maxCountCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';

const listData = [
    {
        title: '0-0',
        key: '0-0',
    },
    {
        title: '0-1',
        key: '0-1'
    },
    {
        title: '0-2',
        key: '0-2',
    },
    {
        title: '0-3',
        key: '0-3',
    },
    {
        title: '0-4',
        key: '0-4',
    },
    {
        title: '0-5',
        key: '0-5',
    },
    {
        title: '0-6',
        key: '0-6',
    }
];

return(
    <>
        <ComboSelect
            mode={'list'}
            TreeProps={{
                treeData: listData
            }}
            maxCount={3}
        />
    </>
)
`;

export const comboWithSearch = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {TableProps} from '@para-ui/core/ComboSelect/interface';

const getTableData = () => {
    const data = [];
    for (let i = 0; i < 10; i++) {
        data.push({title: \`para-ui-\${i}\`, address: '上海', key: i + ''});
    }
    return data;
};

const onSearch = (searchKey: string) => {
    console.log('onSearch:::', searchKey);
};

const tableProps: TableProps = {
    headData: [
        {
            name: 'title',
            label: '名称',
            selected: true,
            width: '200px'
        },
        {
            name: 'address',
            label: '地址',
            selected: true,
            width: '200px'
        }
    ],
    data: getTableData()
};

return(
    <>
        <ComboSelect
            mode={'table'}
            TableProps={tableProps}
            allowClear={true}
            showSearch={true}
            onSearch={onSearch}
        />
    </>
)
`;

export const comboWithError = `
import ComboSelect from '@para-ui/core/ComboSelect';

const treeData = [
    {
        title: '0-0',
        key: '0-0',
        children: [
            {
                title: '0-0-0',
                key: '0-0-0',
                children: [
                    {title: '0-0-0-0', key: '0-0-0-0'},
                    {title: '0-0-0-1', key: '0-0-0-1'},
                    {title: '0-0-0-2', key: '0-0-0-2'},
                ],
            }
        ]
    },
    {
        title: '0-1',
        key: '0-1',
        children: [
            {title: '0-1-0-0', key: '0-1-0-0'},
            {title: '0-1-0-1', key: '0-1-0-1'},
            {title: '0-1-0-2', key: '0-1-0-2'},
        ],
    },
    {
        title: '0-2',
        key: '0-2',
    }
];

return(
    <>
        <ComboSelect
            mode={'tree'}
            TreeProps={{
                treeData,
                checkStrictly: true
            }}
            error={true}
            helperText={'请选择'}
            label={'必填'}
            required={true}
            labelTooltip={{tooltip: '帮助提示'}}
        />

        <ComboSelect
            mode={'tree'}
            TreeProps={{
                treeData,
                checkStrictly: true
            }}
            label={'选填'}
            labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
        />
    </>
)
`;

export const disablePopupCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';
import {TableProps} from '@para-ui/core/ComboSelect/interface';

const getTableData = () => {
    const data = [];
    for (let i = 0; i < 10; i++) {
        data.push({title: \`para-ui-\${i}\`, address: '上海', key: i + ''});
    }
    return data;
};

const tableProps: TableProps = {
    headData: [
        {
            name: 'title',
            label: '名称',
            selected: true,
            width: '200px'
        },
        {
            name: 'address',
            label: '地址',
            selected: true,
            width: '200px'
        }
    ],
    data: getTableData()
};

return(
    <>
        <ComboSelect
            mode={'table'}
            TableProps={tableProps}
            allowClear={true}
            disablePopup={true}
            showSearch={true}
        />
    </>
)
`;

export const emptyCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';

return(
    <>
        <ComboSelect
            mode={'list'}
            TreeProps={{treeData: []}} //数据为空时
        />
    </>
)

`;

export const remoteLoadCombo = `
import ComboSelect from '@para-ui/core/ComboSelect';


return(
    <>
        <ComboSelect
            //mode: table、tree、list
            mode={'list'}
            ctx={'demo'}
            url={'/list/all'}
            method={"Get"}
            showSearch={true}
            replaceFields={{key: 'key', title: 'name'}}
            paramsCallback={(params: { [name: string]: any }) => {
                //接口请求之前，处理参数
                return params;
            }}
            // TableProps={{
            //     //表格可用属性
            // }}
            TreeProps={{
                pagination: true,
            }}
        />
    </>
)
`;

export const customOptionLabel = `
import ComboSelect from '@para-ui/core/ComboSelect';

return(
    <>
        <ComboSelect
            //mode: table、tree、list
            mode={"list"}
            ctx={'demo'}
            url={'/list/all'}
            method={"Get"}
            showSearch={true}
            replaceFields={{key: 'key', title: 'name'}}
            paramsCallback={(params: { [name: string]: any }) => {
                //接口请求之前，处理参数
                return params;
            }}
            getOptionLabel={(nodeData: any) => {
                return \`\${nodeData.key}: \${nodeData.title}\`;
            }}
            optionRender={(nodeData: any) => {
                return \`\${nodeData.key}: \${nodeData.title}\`;
            }}
            // TableProps={{
            //     //表格可用属性
            // }}
            TreeProps={{
                pagination: true,
            }}
        />
    </>
)
`;
