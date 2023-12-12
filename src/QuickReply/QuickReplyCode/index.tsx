/**
 * @author linhd
 * @date 2023/11/27 13:52
 * @description 快捷回复
 */
import React, {FunctionComponent, useRef, useState} from 'react';
import clxs from 'clsx';
import {$prefixCls} from '../../GlobalContext/constant';
import {QuickReplyCodeListProps, QuickReplyCodeProps} from '../index';
import {ReactSortable} from 'react-sortablejs';
import Button from "../../Button";
import Checkbox from "../../Checkbox";
import TextField from "../../TextField";
import PopConfirm from "../../PopConfirm";
import Empty from "../../Empty";
import AutoTips from "../../AutoTips";
import Plus from "@para-ui/icons/Plus";
import Drag from "@para-ui/icons/Drag";
import Delete from "@para-ui/icons/Delete";
import EditOutline from "@para-ui/icons/EditOutline";
import {UUID} from "@paraview/lib";
import useFormatMessage from "../../GlobalContext/useFormatMessage";
import localeJson from "../lang";
import './index.scss';

interface ConstDataProps {
    uuid: string
}

export const QuickReplyCode: FunctionComponent<QuickReplyCodeProps> = (props: QuickReplyCodeProps) => {
    const {
        rowKey = 'id',
        labelKey = 'label',
        valueKey = 'label',
        limitLength,
        className,
        style,
        list,
        add = true,
        edit = true,
        del = true,
        sort = true,
        width = 440,
        minHeight = 200,
        maxHeight = 320,
        placeholder,
        onChange,
        onSelect,
        onShowDelete
    } = props;
    const intl = useFormatMessage('QuickReply', localeJson);
    const [editText, setEditText] = useState<QuickReplyCodeListProps>({});
    const [status, setStatus] = useState<'add' | 'edit' | 'sort' | 'del' | undefined>(); // 输入 排序 删除
    const [selectKey, setSelectKey] = useState<{ [name: string]: true }>({}); // 选中的值
    const [openDel, setOpenDel] = useState<string | undefined>() // 打开删除
    const constData = useRef<ConstDataProps>({
        uuid: UUID()
    })

    const addClick = () => {
        setEditText({[rowKey]: UUID(), [labelKey]: '', [valueKey]: ''})
        setStatus('add');
    }

    const editClick = (item: QuickReplyCodeListProps) => () => {
        setEditText({...item});
        setStatus('edit');
    }

    const backClick = () => {
        setStatus(undefined);
        setSelectKey({});
        setEditText({})
    }

    const sortClick = () => {
        setStatus('sort');
    }

    const delStatus = () => {
        if (status === 'del') {
            onShowDelete && onShowDelete(true);
            setOpenDel(constData.current.uuid);
            return;
        }
        setStatus('del');
    }

    const clickItem = (item: QuickReplyCodeListProps) => {
        if (!status) {
            onSelect && onSelect(item);
            return;
        }
        if (status !== 'del' || openDel) return;
        if (selectKey[item[rowKey]]) delete selectKey[item[rowKey]]
        else selectKey[item[rowKey]] = true;
        setSelectKey({...selectKey});
    }

    const delClick = (item: QuickReplyCodeListProps) => (event: React.MouseEvent) => {
        event.stopPropagation();
        onShowDelete && onShowDelete(true);
        setOpenDel(item[rowKey]);
    }

    const onOkDel = (item?: QuickReplyCodeListProps) => {
        let json: { [name: string]: true } = {};
        if (item) {
            json[item[rowKey]] = true;
        }
        if (constData.current.uuid === openDel) {
            // 批量删除
            json = {...selectKey};
        }
        const handleArr: QuickReplyCodeListProps[] = [];
        list?.forEach((listItem: QuickReplyCodeListProps) => {
            const id = listItem[rowKey];
            delete selectKey[id];
            if (!json[id]) {
                handleArr.push(listItem);
            }
        })
        onChange && onChange(handleArr);
        onShowDelete && onShowDelete(false);
        setOpenDel(undefined);
        setSelectKey({...selectKey});
    }

    const onCancelDel = () => {
        onShowDelete && onShowDelete(false);
        setOpenDel(undefined);
    }

    const changeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        editText[labelKey] = event.target.value;
        editText[valueKey] = event.target.value;
        setEditText({...editText});
    }

    // 确认输入
    const clickInput = () => {
        if (status === 'add') onChange && onChange([editText, ...(list || [])]);
        else {
            const arr: QuickReplyCodeListProps[] = [];
            list?.forEach((item: QuickReplyCodeListProps) => {
                if (item[rowKey] === editText[rowKey]) arr.push(editText);
                else arr.push(item);
            })
            onChange && onChange(arr);
        }
        backClick();
    }

    // 处理头部
    const handleHeader = () => {
        if (!add && !sort && !del) return null;
        return (
            <div className={'quick-reply-code-top'}>
                {
                    add && (
                        <div className={'add-box'}>
                            <Button variant="text" startIcon={<Plus />} onClick={addClick}>{intl('add')}</Button>
                        </div>
                    )
                }
                <div className={'sort-del-box'}>
                    {
                        (status === 'del' || status === 'sort') && (
                            <Button variant="text" className={'back-btn'} onClick={backClick}>{intl('back')}</Button>
                        )
                    }
                    {
                        sort && status !== 'sort' && status !== 'del' && (
                            <Button variant="text" className={'sort-btn'} onClick={sortClick}
                                disabled={!list || list?.length === 0}>{intl('sort')}</Button>
                        )
                    }
                    {
                        del && status !== 'sort' && (
                            <>
                                {
                                    status === 'del' ? (
                                        <PopConfirm
                                            title={intl('del')}
                                            content={intl('delTip')}
                                            controllable={true}
                                            open={constData.current.uuid === openDel}
                                            getPopupContainer={() => document.body}
                                            placement={'bottom-end'}
                                            onOk={onOkDel}
                                            onCancel={onCancelDel}
                                        >
                                            <Button
                                                disabled={JSON.stringify(selectKey) === '{}'}
                                                variant="text"
                                                className={'del-btn'}
                                                onClick={delStatus}>{intl('batchDel')}</Button>
                                        </PopConfirm>
                                    ) : (
                                        <Button
                                            variant="text"
                                            className={'del-btn'}
                                            disabled={!list || list?.length === 0}
                                            onClick={delStatus}>{intl('del')}</Button>
                                    )
                                }
                            </>
                        )
                    }
                </div>
            </div>
        )
    }

    // 处理图标
    const handleIcon = (item: QuickReplyCodeListProps) => {
        if (status === 'del') {
            return (
                <PopConfirm
                    title={intl('del')}
                    content={intl('delTip')}
                    controllable={true}
                    open={item[rowKey] === openDel}
                    placement={'bottom-end'}
                    onOk={() => onOkDel(item)}
                    onCancel={onCancelDel}
                    getPopupContainer={() => document.body}
                >
                    <Delete onClick={delClick(item)} />
                </PopConfirm>
            )
        }
        if (status === 'sort') return <Drag className={'sort-icon'} />;
        if (edit) return <EditOutline onClick={editClick(item)} />;
        return null;
    }

    // 处理内容
    const handleContent = () => {
        if (!list || list?.length === 0) {
            return <div className={'list-empty'}><Empty size={'small'} /></div>
        }
        return (
            <>
                {
                    list?.map((item: QuickReplyCodeListProps) => {
                        return (
                            <div className={'info-item'} key={item[rowKey]} onClick={() => clickItem(item)}>
                                {status === 'del' &&
                                    <Checkbox className={'info-item-checkbox'}
                                        checked={selectKey[item[rowKey]] || false} />}
                                <div className={'label-box'}>
                                    <AutoTips placement={'top-start'}>{item[labelKey]}</AutoTips>
                                </div>
                                {handleIcon(item)}
                            </div>
                        )
                    })
                }
            </>
        )
    }

    const onDragSort = (newValueList: QuickReplyCodeListProps[]) => {
        const arr: QuickReplyCodeListProps[] = [];
        for (let i = 0, l = newValueList.length; i < l; i++) {
            const item = newValueList[i];
            delete item.chosen;
            delete item.selected;
            arr.push(item);
        }
        onChange && onChange(arr);
    }

    const handleContentRender = () => {
        if (sort) {
            return (
                <ReactSortable
                    id={rowKey}
                    list={list as any || []}
                    handle={'.sort-icon'}
                    animation={150}
                    setList={onDragSort}
                    className={`quick-reply-code-bottom-scroll ${$prefixCls}-scrollbar-small`}
                >
                    {handleContent()}
                </ReactSortable>
            )
        }

        return (
            <div className={`quick-reply-code-bottom-scroll`}>
                {handleContent()}
            </div>
        )
    }

    const handleTextField = () => {
        if (status !== 'add' && status !== 'edit') return;
        return (
            <div className={'edit-box'}>
                <TextField
                    multiline={true}
                    className={'text-input'}
                    placeholder={placeholder || intl('pleaseEnter')}
                    resize={false}
                    hideErrorDom={true}
                    limitLength={limitLength}
                    value={editText[valueKey]}
                    onChange={changeInput}
                />
                <div className={'edit-footer'}>
                    <Button variant="outlined" size={"small"} onClick={backClick}>{intl('cancel')}</Button>
                    <Button size={"small"} onClick={clickInput}>{intl('confirm')}</Button>
                </div>
            </div>
        )
    }

    // 处理样式
    const handleStyle = () => {
        const styleCom: React.CSSProperties = {
            ...style
        }
        if (width) styleCom.width = typeof width === "number" ? (width + 'px') : width;
        if (minHeight) styleCom.minHeight = typeof minHeight === "number" ? (minHeight + 'px') : minHeight;
        if (maxHeight) styleCom.maxHeight = typeof maxHeight === "number" ? (maxHeight + 'px') : maxHeight;
        return styleCom
    }

    const handleLine = () => {
        if (del && sort) return true;
        if (del && status === 'del') return true;
        return false;
    }

    return (
        <div
            className={clxs(
                `${$prefixCls}-quick-reply-code`,
                `${$prefixCls}-scrollbar-small`,
                className,
                {
                    [`${$prefixCls}-quick-reply-code-add`]: add,
                    [`${$prefixCls}-quick-reply-code-edit`]: edit,
                    [`${$prefixCls}-quick-reply-code-del`]: del,
                    [`${$prefixCls}-quick-reply-code-sort`]: sort,
                    [`${$prefixCls}-quick-reply-code-line`]: handleLine(),
                }
            )}
            style={handleStyle()}
        >
            {handleHeader()}
            <div className={'quick-reply-code-bottom'}>
                {handleContentRender()}
            </div>
            {handleTextField()}
        </div>
    )
}

export default QuickReplyCode;
