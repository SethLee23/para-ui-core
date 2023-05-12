/**
 * @author lhq
 * @date 2023/3/21 2:04 PM
 * @description 源码字符串
 */
export const basicDynamicMultiBox = `
import {ArrowRight} from "@para-ui/icons"
import DynamicMultiBox from '@para-ui/core/DynamicMultiBox';
import {IConfig, ICurrentItem, IErrors, IValueList} from "@para-ui/core/DynamicMultiBox/interface";
const selectList = [
    {label: '编码', value: 'code'},
    {label: '备注', value: 'remark'},
    {label: '中文', value: 'chinese'},
    {label: '英文', value: 'english'},
    {label: '名字', value: 'username'},
    {label: '年龄', value: 'age'},
    {label: '电话', value: 'phone'},
    {label: '邮箱', value: 'email'},
]
const ParaDynamicMultiBox: FunctionComponent = () => {
    
    const [valueArr, setValueArr] = useState<IValueList[]>([
        { id: '1',iamProperty: 'code', tableProperty: 'code' },
        { id: '2',iamProperty: 'remark', tableProperty: 'remark' },
        { id: '3',iamProperty: 'chinese', tableProperty: 'chinese' },
        { id: '4',iamProperty: 'english', tableProperty: 'english' },
        { id: '5',iamProperty: 'username', tableProperty: 'username' },
        { id: '6',iamProperty: 'age', tableProperty: 'age' },
        { id: '7',iamProperty: 'phone', tableProperty: 'phone' },
        { id: '7',iamProperty: 'email', tableProperty: 'email' },
    ]);
    const [errors, setErrors] = useState<IErrors[]>([
        { id: '1',iamProperty: '', tableProperty: '' },
        { id: '2',iamProperty: '', tableProperty: '' },
        { id: '3',iamProperty: '', tableProperty: '' },
        { id: '4',iamProperty: '', tableProperty: '' },
        { id: '5',iamProperty: '', tableProperty: '' },
        { id: '6',iamProperty: '', tableProperty: '' },
        { id: '7',iamProperty: '', tableProperty: '' },
        { id: '7',iamProperty: '', tableProperty: '' },
    ])
    const [config, setConfig] = useState<IConfig[]>([
        {
            name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
            isDisabled: (rowIndex: number, name: string, valueList?: IValueList) => {
                let rowValue = valueList?.[rowIndex]?.[name];
                let values: string[] = ['code', 'remark', 'chinese', 'english']

                return name === 'iamProperty' && values.includes(rowValue);
            }
        },
        {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
    ]);

    const onChange = (valueList: IValueList[], currentItem?: ICurrentItem) => {
        setValueArr(valueList);
    }

    const onAdd = (valueList: IValueList[]) => {
        setValueArr(valueList);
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
            deleteDisable={['1','2','3','4']}
            icon={<div className={'arrow-right'}><ArrowRight/></div>}
       />              
    );
};

.arrow-right {
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(171,176,185,0.12);
    border-radius: 4px;
    width: 36px;
    height: 36px;
    svg {
      color: #2e3743;
    }
  }
`;

export const basicDynamicMultiBox2 = `
import DynamicMultiBox from '@para-ui/core/DynamicMultiBox';
import {IConfig, ICurrentItem, IErrors, IValueList} from "@para-ui/core/DynamicMultiBox/interface";
const selectList = [
    {label: '编码', value: 'code'},
    {label: '备注', value: 'remark'},
    {label: '中文', value: 'chinese'},
    {label: '英文', value: 'english'},
    {label: '名字', value: 'username'},
    {label: '年龄', value: 'age'},
    {label: '电话', value: 'phone'},
    {label: '邮箱', value: 'email'},
]
const ParaDynamicMultiBox: FunctionComponent = () => {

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
    const onChange = (valueList: IValueList[], currentItem?: ICurrentItem) => {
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
    }
    return (
                    <DynamicMultiBox
                        config={config}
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
                    />
       
    );
};

`
