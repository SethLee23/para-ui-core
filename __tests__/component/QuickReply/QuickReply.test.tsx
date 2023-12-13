import React, {useState} from 'react';
import {render, fireEvent} from '@testing-library/react';
import QuickReply, {QuickReplyCode, QuickReplyCodeListProps} from '../../../src/QuickReply';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('QuickReply Component', () => {
    it('QuickReplyCode correctly', () => {
        let changVal: string = '';
        let selectVal: string = '';
        const Test = () => {
            const [list, setList] = useState<QuickReplyCodeListProps[]>([
                {
                    label: 'label1',
                    id: '1'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '2'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '3'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '4'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '5'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '6'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '7'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '8'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '9'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '10'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '11'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '12'
                }
            ]);

            const onChange = (arr: QuickReplyCodeListProps[]) => {
                setList(arr);
                changVal = arr[0].label!;
            };

            const onSelect = (item: QuickReplyCodeListProps) => {
                selectVal = item.label!;
            }

            return (
                <QuickReplyCode
                    className={'demo'}
                    style={{}}
                    list={list}
                    placeholder={'请输入内容'}
                    limitLength={255}
                    width={500}
                    minHeight={300}
                    maxHeight={400}
                    onSelect={onSelect}
                    onChange={onChange}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-quick-reply-code`);
        expect(dom).toBeInTheDocument();
        const itemBtn = container.querySelector('.info-item:first-child');
        fireEvent.click(itemBtn!);
        expect(selectVal).toBe('label1');
        const addBtn = container.querySelector('.add-box button');
        fireEvent.click(addBtn!);
        const cancel = container.querySelector('.edit-footer button:first-child');
        fireEvent.click(cancel!);
        fireEvent.click(addBtn!);
        const inputDom = container.querySelector('textarea')!;
        fireEvent.change(inputDom, {target: {value: '123'}});
        const confirm = container.querySelector('.edit-footer button:last-child');
        fireEvent.click(confirm!)
        expect(changVal).toBe('123');
        const editBtn = container.querySelector('.info-item:first-child > svg');
        fireEvent.click(editBtn!);
        const inputDom1 = container.querySelector('textarea')!;
        fireEvent.change(inputDom1, {target: {value: '456'}});
        const confirm1 = container.querySelector('.edit-footer button:last-child');
        fireEvent.click(confirm1!)
        expect(changVal).toBe('456');
        const delBtn = container.querySelector('.sort-del-box button:last-child');
        fireEvent.click(delBtn!);
        const itemBtnDel = container.querySelector('.info-item:first-child svg');
        fireEvent.click(itemBtnDel!);
        const confirmBtn = document.querySelector('.popconfirm-btns button:last-child');
        fireEvent.click(confirmBtn!);
        const check = container.querySelector(`.${$prefixCls}-checkbox`);
        fireEvent.click(check!);
        const delBtnBatch = container.querySelector('.sort-del-box button:last-child');
        fireEvent.click(delBtnBatch!);
        const confirmBtn1 = document.querySelector('.popconfirm-btns button:last-child');
        fireEvent.click(confirmBtn1!);
        const backBtn = container.querySelector('.sort-del-box button:first-child');
        fireEvent.click(backBtn!);
        const sortBtn = container.querySelector('.sort-del-box button:first-child');
        fireEvent.click(sortBtn!);
        const sortBackBtn = container.querySelector('.sort-del-box button:first-child');
        fireEvent.click(sortBackBtn!);
    });
    it('QuickReply correctly', () => {
        let changVal: string = '';
        let changeList: string = '';
        const Test = () => {
            const [list, setList] = useState<QuickReplyCodeListProps[]>([
                {
                    label: 'label1',
                    id: '1'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '2'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '3'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '4'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '5'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '6'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '7'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '8'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '9'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '10'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '11'
                },
                {
                    label: '快捷回复文本内容, 快捷回复文本',
                    id: '12'
                }
            ]);
            const [val, setVal] = useState<string>('');

            const onChange = (str: string) => {
                setVal(str);
                changVal = str;
            };

            const onChangeList = (arr: QuickReplyCodeListProps[]) => {
                setList(arr);
                changeList = arr[0].label!;
            };

            return (
                <QuickReply
                    className={'demo'}
                    value={val}
                    list={list}
                    onChange={onChange}
                    onChangeList={onChangeList}
                    style={{width: '590px'}}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-quick-reply`);
        expect(dom).toBeInTheDocument();
        const quickCodeBtn = container.querySelector('.quick-reply-header button');
        fireEvent.click(quickCodeBtn!);
        const infoDom = document.querySelector('.info-item');
        fireEvent.click(infoDom!);
        expect(changVal).toBe('label1');
        const inputDom = container.querySelector('textarea')!;
        fireEvent.change(inputDom, {target: {value: '123'}});
        expect(changVal).toBe('123');
        const settingBtn = container.querySelector('.quick-reply-header button:last-child');
        fireEvent.click(settingBtn!);
        const addBtn = document.querySelector('.add-box button');
        fireEvent.click(addBtn!);
        const listInputDom = document.querySelector('.edit-box textarea')!;
        fireEvent.change(listInputDom, {target: {value: '456'}});
        const confirm = document.querySelector('.edit-footer button:last-child');
        fireEvent.click(confirm!);
        expect(changeList).toBe('456');
    });
});
