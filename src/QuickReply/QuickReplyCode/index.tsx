/**
 * @author linhd
 * @date 2023/11/27 13:52
 * @description 快捷回复
 */
import React, {FunctionComponent, useMemo, useRef, useState} from 'react';
import clxs from 'clsx';
import {$prefixCls} from '../../GlobalContext/constant';
import {QuickReplyCodeListProps, QuickReplyCodeProps} from '../index';
import {ReactSortable} from 'react-sortablejs';
import Button from "../../Button";
import Checkbox from "../../Checkbox";
import TextField from "../../TextField";
import PopConfirm from "../../PopConfirm";
import AutoTips from "../../AutoTips";
import Plus from "@para-ui/icons/Plus";
import Drag from "@para-ui/icons/Drag";
import Delete from "@para-ui/icons/Delete";
import EditOutline from "@para-ui/icons/EditOutline";
import {UUID} from "@paraview/lib";
import './index.scss';

interface ConstDataProps {
    uuid: string
}

export const QuickReplyCode: FunctionComponent<QuickReplyCodeProps> = (props: QuickReplyCodeProps) => {
    const {
        rowKey = 'id',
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
        onChange
    } = props;
    const [status, setStatus] = useState<'add' | 'edit' | 'sort' | 'del' | undefined>(); // 输入 排序 删除
    const [selectKey, setSelectKey] = useState<{ [name: string]: true }>({}); // 选中的值
    const [openDel, setOpenDel] = useState<string | undefined>() // 打开删除
    const constData = useRef<ConstDataProps>({
        uuid: UUID()
    })

    const addClick = () => {
        setStatus('add');
    }

    const editClick = () => {
        setStatus('edit');
    }

    const backClick = () => {
        setStatus(undefined);
        setSelectKey({});
    }

    const sortClick = () => {
        setStatus('sort');
    }

    const delStatus = () => {
        if (status === 'del') {
            setOpenDel(constData.current.uuid);
            return;
        }
        setStatus('del');
    }

    const clickItem = (item: QuickReplyCodeListProps) => {
        if (status !== 'del' || openDel) return;
        if (selectKey[item[rowKey]]) delete selectKey[item[rowKey]]
        else selectKey[item[rowKey]] = true;
        setSelectKey({...selectKey});
    }

    const delClick = (item: QuickReplyCodeListProps) => (event: React.MouseEvent) => {
        event.stopPropagation();
        setOpenDel(item[rowKey]);
    }

    const onOkDel = (item?: QuickReplyCodeListProps) => {
        if (constData.current.uuid === openDel) {
            // 批量删除
        }
        setOpenDel(undefined);
    }

    const onCancelDel = () => {
        if (constData.current.uuid === openDel) {
            // 批量删除
        }
        setOpenDel(undefined);
    }

    // 处理头部
    const handleHeader = () => {
        if (!add && !sort && !del) return null;
        return (
            <div className={'quick-reply-code-top'}>
                {
                    add && (
                        <div className={'add-box'}>
                            <Button variant="text" startIcon={<Plus />} onClick={addClick}>添加</Button>
                        </div>
                    )
                }
                <div className={'sort-del-box'}>
                    {
                        (status === 'del' || status === 'sort') && (
                            <Button variant="text" className={'back-btn'} onClick={backClick}>返回</Button>
                        )
                    }
                    {
                        sort && status !== 'sort' && status !== 'del' && (
                            <Button variant="text" className={'sort-btn'} onClick={sortClick}>排序</Button>
                        )
                    }
                    {
                        del && status !== 'sort' && (
                            <>
                                {
                                    status === 'del' ? (
                                        <PopConfirm
                                            title={'删除'}
                                            content={'删除后此回复将无法使用，确认要删除吗？'}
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
                                                onClick={delStatus}>{'批量删除'}</Button>
                                        </PopConfirm>
                                    ) : (
                                        <Button
                                            variant="text"
                                            className={'del-btn'}
                                            onClick={delStatus}>{'删除'}</Button>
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
                    title={'删除'}
                    content={'删除后此回复将无法使用，确认要删除吗？'}
                    controllable={true}
                    open={item[rowKey] === openDel}
                    placement={'bottom-end'}
                    onOk={onOkDel}
                    onCancel={onCancelDel}
                    getPopupContainer={() => document.body}
                >
                    <Delete onClick={delClick(item)} />
                </PopConfirm>
            )
        }
        if (status === 'sort') return <Drag className={'sort-icon'} />;
        if (edit) return <EditOutline />;
        return null;
    }

    // 处理内容
    const handleContent = () => {
        return (
            <>
                {
                    list?.map((item: QuickReplyCodeListProps) => {
                        return (
                            <div className={'info-item'} key={item.id} onClick={() => clickItem(item)}>
                                {status === 'del' &&
                                    <Checkbox className={'info-item-checkbox'}
                                        checked={selectKey[item[rowKey]] || false} />}
                                <div className={'label-box'}>
                                    <AutoTips>{item.label}</AutoTips>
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
                    list={list as any}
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
            <div className={`quick-reply-code-bottom-scroll ${$prefixCls}-scrollbar-small`}>
                {handleContent()}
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
        </div>
    )
}

export default QuickReplyCode;
