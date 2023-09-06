import React, {useState} from 'react';
import {render, fireEvent, screen, act} from '@testing-library/react';
import DynamicMultiBox from '../../../src/DynamicMultiBox';
import {$prefixCls} from '../../../src/GlobalContext/constant';
import {sleep} from "../../utils";
import {IConfig, ICurrentItem, IErrors, IFilterParams, IValueList} from "../../../src/DynamicMultiBox/interface";
import {ArrowRight} from "@para-ui/icons";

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

describe('DynamicMultiBox Component', () => {
    it('DynamicMultiBox correctly', () => {
        const Test = () => {
            const [valueArr, setValueArr] = useState<IValueList[]>([
                {id: '1', iamProperty: 'code', tableProperty: 'code'},
                {id: '2', iamProperty: 'remark', tableProperty: 'remark'},
                {id: '3', iamProperty: 'chinese', tableProperty: 'chinese'},
                {id: '4', iamProperty: 'english', tableProperty: 'english'},
                {id: '5', iamProperty: 'username', tableProperty: 'username'},
                {id: '6', iamProperty: 'age', tableProperty: 'age'},
                {id: '7', iamProperty: 'phone', tableProperty: 'phone'},
                {id: '8', iamProperty: 'email', tableProperty: 'email'},
            ]);
            const [config, setConfig] = useState<IConfig[]>([
                {
                    name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
                },
                {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
                {name: 'inputDemo', inputType: 'TextField', isFixed: true, label: '输入框'},
            ]);

            return (
                <div style={{width: '100%'}}>
                    <DynamicMultiBox
                        config={config}
                        valueList={valueArr}
                        icon={<div className={'arrow-right'}><ArrowRight /></div>}
                        isSort={true}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        const label = screen.getByText('IAM系统内属性');
        const label1 = screen.getByText('上传表格属性');
        const label2 = screen.getByText('输入框');
        expect(label).toBeInTheDocument();
        expect(label1).toBeInTheDocument();
        expect(label2).toBeInTheDocument();
        const itemListDom = container.querySelectorAll('.content-row-form')!;
        expect(itemListDom.length).toBe(8);
    });
    it('DynamicMultiBox error', () => {
        const Test = () => {
            const [valueArr, setValueArr] = useState<IValueList[]>([
                {id: '1', iamProperty: 'code', tableProperty: 'code'},
                {id: '2', iamProperty: 'remark', tableProperty: 'remark'},
                {id: '3', iamProperty: 'chinese', tableProperty: 'chinese'},
                {id: '4', iamProperty: 'english', tableProperty: 'english'},
                {id: '5', iamProperty: 'username', tableProperty: 'username'},
                {id: '6', iamProperty: 'age', tableProperty: 'age'},
                {id: '7', iamProperty: 'phone', tableProperty: 'phone'},
                {id: '8', iamProperty: 'email', tableProperty: 'email'},
            ]);
            const [config, setConfig] = useState<IConfig[]>([
                {
                    name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
                },
                {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
                {name: 'inputDemo', inputType: 'TextField', isFixed: true, label: '输入框'},
            ]);
            const [errors, setErrors] = useState<IErrors[]>([
                {id: '1', iamProperty: '请选择', tableProperty: ''},
                {id: '2', iamProperty: '', tableProperty: ''},
                {id: '3', iamProperty: '', tableProperty: ''},
                {id: '4', iamProperty: '', tableProperty: ''},
                {id: '5', iamProperty: '', tableProperty: ''},
                {id: '6', iamProperty: '', tableProperty: ''},
                {id: '7', iamProperty: '', tableProperty: ''},
                {id: '8', iamProperty: '', tableProperty: ''},
            ]);

            return (
                <div style={{width: '100%'}}>
                    <DynamicMultiBox
                        config={config}
                        valueList={valueArr}
                        errors={errors}
                        isSort={true}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        const firstItem = container.querySelector('.content-row-form:first-child')!;
        const errorDom = firstItem.querySelector(`.form-item:first-child .${$prefixCls}-helper-text`);
        expect(errorDom).toBeInTheDocument();
    })
    it('DynamicMultiBox deleteDisable', () => {
        const Test = () => {
            const [valueArr, setValueArr] = useState<IValueList[]>([
                {id: '1', iamProperty: 'code', tableProperty: 'code'},
                {id: '2', iamProperty: 'remark', tableProperty: 'remark'},
                {id: '3', iamProperty: 'chinese', tableProperty: 'chinese'},
                {id: '4', iamProperty: 'english', tableProperty: 'english'},
                {id: '5', iamProperty: 'username', tableProperty: 'username'},
                {id: '6', iamProperty: 'age', tableProperty: 'age'},
                {id: '7', iamProperty: 'phone', tableProperty: 'phone'},
                {id: '8', iamProperty: 'email', tableProperty: 'email'},
            ]);
            const [config, setConfig] = useState<IConfig[]>([
                {
                    name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
                },
                {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
                {name: 'inputDemo', inputType: 'TextField', isFixed: true, label: '输入框'},
            ]);

            return (
                <div style={{width: '100%'}}>
                    <DynamicMultiBox
                        config={config}
                        valueList={valueArr}
                        isSort={true}
                        deleteDisable={['1', '2', '3', '4', '5', '6', '7', '9']}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        const delDom = container.querySelector('.hidden-icon');
        expect(delDom).toBeInTheDocument();
    });
    it('DynamicMultiBox disabled disabledAdd', () => {
        const Test = () => {
            const [valueArr, setValueArr] = useState<IValueList[]>([
                {id: '1', iamProperty: 'code', tableProperty: 'code'},
                {id: '2', iamProperty: 'remark', tableProperty: 'remark'},
                {id: '3', iamProperty: 'chinese', tableProperty: 'chinese'},
                {id: '4', iamProperty: 'english', tableProperty: 'english'},
                {id: '5', iamProperty: 'username', tableProperty: 'username'},
                {id: '6', iamProperty: 'age', tableProperty: 'age'},
                {id: '7', iamProperty: 'phone', tableProperty: 'phone'},
                {id: '8', iamProperty: 'email', tableProperty: 'email'},
            ]);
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
                {name: 'inputDemo', inputType: 'TextField', isFixed: true, label: '输入框'},
            ]);

            return (
                <div style={{width: '100%'}}>
                    <DynamicMultiBox
                        config={config}
                        valueList={valueArr}
                        isSort={true}
                        disabledAdd={true}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        const disabledDom = document.querySelector(`.${$prefixCls}-select-disabled`);
        expect(disabledDom).toBeInTheDocument();
        const disabledAddDom = container.querySelector('.disabled-add')!;
        expect(disabledAddDom).toBeInTheDocument();
        fireEvent.click(disabledAddDom);
    })
    it('DynamicMultiBox checkhead', async () => {
        let checkName: string = '';
        const Test = () => {
            const [valueArr, setValueArr] = useState<IValueList[]>([
                {id: '1', iamProperty: 'code', tableProperty: 'code'},
                {id: '2', iamProperty: 'remark', tableProperty: 'remark'},
                {id: '3', iamProperty: 'chinese', tableProperty: 'chinese'},
                {id: '4', iamProperty: 'english', tableProperty: 'english'},
                {id: '5', iamProperty: 'username', tableProperty: 'username'},
                {id: '6', iamProperty: 'age', tableProperty: 'age'},
                {id: '7', iamProperty: 'phone', tableProperty: 'phone'},
                {id: '8', iamProperty: 'email', tableProperty: 'email'},
            ]);
            const [config, setConfig] = useState<IConfig[]>([
                {name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,},
                {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
                {name: 'test1', inputType: 'TextField', label: '测试1'},
                {name: 'test2', inputType: 'Select', label: '测试2', list: selectList},
                {name: 'test3', inputType: 'InputNumber', label: '测试3'},
            ]);

            const onFilter = (val: IFilterParams) => {
                checkName = val.name!;
            }

            return (
                <div style={{width: '100%'}}>
                    <DynamicMultiBox
                        config={config}
                        valueList={valueArr}
                        isSort={true}
                        isFilter={true}
                        onFilter={onFilter}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        await act(async () => {
            const filterDom = container.querySelector('.operator-column-icon-panel')!;
            fireEvent.click(filterDom);
            await sleep(300);
            const checkDom = document.querySelector('.checkbox-group-content > span > label')!;
            fireEvent.click(checkDom);
            expect(checkName).toBe('test1');
            await sleep(300);
            fireEvent.click(checkDom);
            expect(checkName).toBe('test1');
            await sleep(300);
            fireEvent.click(checkDom);
            expect(checkName).toBe('test1');
            await sleep(300);
            const restDom = document.querySelector('.restore-default')!;
            fireEvent.click(restDom);
            expect(checkName).toBe(undefined);
        })
    });
    it('DynamicMultiBox onChange', () => {
        let valueInput: string = '';
        let addBol: boolean = false;
        let delBol: boolean = false;
        const Test = () => {
            const [valueArr, setValueArr] = useState<IValueList[]>([
                {id: '1', iamProperty: 'code', tableProperty: 'code'},
                {id: '2', iamProperty: 'remark', tableProperty: 'remark'},
                {id: '3', iamProperty: 'chinese', tableProperty: 'chinese'},
                {id: '4', iamProperty: 'english', tableProperty: 'english'},
                {id: '5', iamProperty: 'username', tableProperty: 'username'},
                {id: '6', iamProperty: 'age', tableProperty: 'age'},
                {id: '7', iamProperty: 'phone', tableProperty: 'phone'},
                {id: '8', iamProperty: 'email', tableProperty: 'email'},
            ]);
            const [config, setConfig] = useState<IConfig[]>([
                {
                    name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
                },
                {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
                {name: 'TextField', inputType: 'TextField', isFixed: true, label: '输入框'},
                {name: 'InputNumber', inputType: 'InputNumber', isFixed: true, label: 'InputNumber'},
                {name: 'Switch', inputType: 'Switch', isFixed: true, label: 'Switch'},
                {name: 'InputLang', inputType: 'InputLang', isFixed: true, label: 'InputLang'},
                {name: 'ComboSelect', inputType: 'ComboSelect', isFixed: true, label: 'ComboSelect'},
                {name: 'DatePicker', inputType: 'DatePicker', isFixed: true, label: 'DatePicker'},
                {name: 'custom', inputType: 'custom', isFixed: true, label: 'custom'},
            ]);

            const onChange = (valueList: IValueList[], currentItem?: ICurrentItem) => {
                valueInput = currentItem?.value;
                setValueArr(valueList);
            }

            const onAdd = (valueList: IValueList[]) => {
                addBol = true;
                setValueArr([...valueList]);
            }

            const onDelete = (valueList: IValueList[]) => {
                delBol = true;
                setValueArr([...valueList])
            }

            return (
                <div style={{width: '100%'}}>
                    <DynamicMultiBox
                        checkedValue={[]}
                        config={config}
                        valueList={valueArr}
                        onChange={onChange}
                        onAdd={onAdd}
                        onDelete={onDelete}
                        icon={<div className={'arrow-right'}><ArrowRight /></div>}
                        isSort={true}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        const firstItem = container.querySelector('.content-row-form:first-child')!;
        const input = firstItem.querySelector('input')!;
        fireEvent.change(input, {target: {value: '123'}});
        expect(valueInput).toBe('123');
        const delDom = firstItem.querySelector('.delete-icon')!;
        fireEvent.click(delDom);
        expect(delBol).toBe(true);
        const addDom = container.querySelector('.add-button')!;
        fireEvent.click(addDom);
        expect(addBol).toBe(true);
    });
    it('DynamicMultiBox resize', () => {
        const Test = () => {
            const [valueArr, setValueArr] = useState<IValueList[]>([
                {id: '1', iamProperty: 'code', tableProperty: 'code'},
                {id: '2', iamProperty: 'remark', tableProperty: 'remark'},
                {id: '3', iamProperty: 'chinese', tableProperty: 'chinese'},
                {id: '4', iamProperty: 'english', tableProperty: 'english'},
                {id: '5', iamProperty: 'username', tableProperty: 'username'},
                {id: '6', iamProperty: 'age', tableProperty: 'age'},
                {id: '7', iamProperty: 'phone', tableProperty: 'phone'},
                {id: '8', iamProperty: 'email', tableProperty: 'email'},
            ]);
            const [config, setConfig] = useState<IConfig[]>([
                {
                    name: 'iamProperty', inputType: 'Select', isFixed: true, label: 'IAM系统内属性', list: selectList,
                },
                {name: 'tableProperty', inputType: 'Select', isFixed: true, label: '上传表格属性', list: selectList},
                {name: 'TextField', inputType: 'TextField', isFixed: true, label: '输入框'},
                {name: 'InputNumber', inputType: 'InputNumber', isFixed: true, label: 'InputNumber'},
                {name: 'Switch', inputType: 'Switch', isFixed: true, label: 'Switch'},
                {name: 'InputLang', inputType: 'InputLang', isFixed: true, label: 'InputLang'},
                {name: 'ComboSelect', inputType: 'ComboSelect', isFixed: true, label: 'ComboSelect'},
                {name: 'DatePicker', inputType: 'DatePicker', isFixed: true, label: 'DatePicker'},
                {name: 'custom', inputType: 'custom', isFixed: true, label: 'custom'},
            ]);
            return (
                <div style={{width: '100%'}}>
                    <DynamicMultiBox
                        checkedValue={[]}
                        config={config}
                        valueList={valueArr}
                        isSort={true}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        window.dispatchEvent(new Event('resize'));

    });
});
