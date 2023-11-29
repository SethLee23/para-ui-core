/**
 * @author linhd
 * @date 2023/11/27 13:52
 * @description 快捷回复
 */
import React, {FunctionComponent, useState} from 'react';
import clxs from 'clsx';
import {$prefixCls} from '../../GlobalContext/constant';
import {QuickReplyCodeProps} from '../index';
import {ReactSortable} from 'react-sortablejs';
import Button from "../../Button";
import Checkbox from "../../Checkbox";
import TextField from "../../TextField";
import Plus from "@para-ui/icons/Plus";
import Drag from "@para-ui/icons/Drag";
import Delete from "@para-ui/icons/Delete";
import EditOutline from "@para-ui/icons/EditOutline";
import './index.scss';


export const QuickReplyCode: FunctionComponent<QuickReplyCodeProps> = (props: QuickReplyCodeProps) => {

    const {
        className,
        style,
        add = true,
        edit = true,
        del = true,
        sort = true
    } = props;
    const [status, setStatus] = useState<'input' | 'sort' | 'del' | undefined>(); // 输入 排序 删除

    const addClick = () => {

    }

    const backClick = () => {

    }

    const sortClick = () => {

    }

    const delClick = () => {

    }

    // 处理头部
    const handleHeader = () => {
        return (
            <div className={'quick-reply-code-top'}>
                <div className={'add-box'}>
                    <Button variant="text" startIcon={<Plus />} onClick={addClick}>添加</Button>
                </div>
                <div className={'sort-del-box'}>
                    <Button variant="text" className={'back-btn'} onClick={backClick}>返回</Button>
                    <Button variant="text" className={'sort-btn'} onClick={sortClick}>排序</Button>
                    {
                        del && (
                            <Button
                                variant="text"
                                className={'del-btn'}
                                onClick={delClick}>{status === 'del' ? '批量删除' : '删除'}</Button>
                        )
                    }
                </div>
            </div>
        )
    }

    // 处理内容
    const handleContent = () => {
        return (
            <div className={'quick-reply-code-bottom'}>
                12312
            </div>
        )
    }

    // 处理样式
    const handleStyle = () => {
        const styleCom: React.CSSProperties = {
            ...style
        }
        return styleCom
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
                }
            )}
            style={handleStyle()}
        >
            {handleHeader()}
            {handleContent()}
        </div>
    )
}

export default QuickReplyCode;
