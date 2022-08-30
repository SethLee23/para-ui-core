/*
 * @Author: yanshaofeng
 * @Date: 2021-11-01 13:45:39
 * @LastEditTime: 2021-11-23 18:57:24
 * @LastEditors: Please set LastEditors
 * @Description: 穿梭框
 * @FilePath: \para-ui-core\src\Transfer\index.tsx
 */
import React, {useState, useEffect, useCallback} from 'react';
import clsx from "clsx";
import {Checkbox} from '../Checkbox';
import {Search} from '../Search';
import AutoTips from '../AutoTips';
import Button from '../Button';
import SearchIcon from '@para-ui/icons/Search';
import Left from "@para-ui/icons/Left";
import Right from "@para-ui/icons/Right";
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {$prefixCls} from '../GlobalContext/constant';
import './style/index.scss'

/**
 * @description: 穿梭框
 * @param className{string} 类名
 * @param style{string} 样式
 * @param data{Array} 数据源
 * @param value{Array} 当前选中的值
 * @param onChange{Function} 值改变时的回调
 * @param title{String} 标题
 *
 */
interface TransferProps {
    className?: string;
    style?: React.CSSProperties;
    data?: Array<any>;
    value?: Array<any>;
    onChange?: (data: Array<any>) => void;
    titles?: Array<string>;
}

export const Transfer = (
    {
        data = [],
        value,
        onChange,
        titles,
        className,
        style
    }: TransferProps
) => {
    const intl = useFormatMessage('Transfer', localeJson);
    const [leftData, setLeftData] = useState(data);
    const [rightData, setRightData] = useState([]);
    const [leftChecked, setleftChecked] = useState('');
    const [rightChecked, setrightChecked] = useState('');
    const [leftCount, setLeftCount] = useState(0);
    const [rightCount, setRightCount] = useState(0);
    const [actionLeftStyle, setActionLeftStyle] = useState('');
    const [actionRightStyle, setActionRightStyle] = useState('');

    useEffect(() => {
        if (value) setRightData([...value])
    }, [value])

    const onchange = useCallback((e: any, bol: boolean, index: number, direction: 'left' | 'right') => {
        if (direction === 'left') {
            leftData[index].checked = bol;
            setLeftData([...leftData]);
        } else {
            rightData[index].checked = bol;
            setRightData([...rightData]);
        }
    }, [leftData, rightData])

    const queryAll = useCallback((e, direction) => {
        if (direction === 'left') {
            leftData.forEach(item => {
                if (!item.disabled) item.checked = e.target.checked;
            })
            setLeftData([...leftData]);
        } else {
            rightData.forEach(item => {
                if (!item.disabled) item.checked = e.target.checked;
            })
            setRightData([...rightData]);
        }
        //console.log(e.target.checked)
        setleftChecked(e.target.checked);
    }, [leftData, rightData])

    const onMove = (direction: 'left' | 'right') => {
        let newData = [];
        if (direction === 'left') {
            newData = [...rightData];
            newData.forEach(item => {
                if (item.checked) {
                    item.checked = false;
                    leftData.push(item);
                    rightData.splice(rightData.indexOf(item), 1);
                }
            })

        } else {
            newData = [...leftData];
            newData.forEach(item => {
                if (item.checked) {
                    item.checked = false;
                    rightData.push(item);
                    leftData.splice(leftData.indexOf(item), 1);
                }
            })
        }
        setLeftData([...leftData]);
        setRightData([...rightData]);
        onChange && onChange(rightData);
    }

    const onSearch = (e, direction) => {
        const str = ['', ...e, ''].join('.*');
        const reg = new RegExp(str, 'i');
        let result = [];
        if (direction === 'left') {
            result = leftData.filter(item => reg.test(item.name) || reg.test(item.description));
            setLeftData(result)
        } else {
            result = rightData.filter(item => reg.test(item.name) || reg.test(item.description));
            setRightData(result)
        }
    }

    /**
     * 计算全选,半选
     * @return {'' | 'checked' | 'indeterminate'} 全不选 / 全选 / 半选
     * */
    const calculationStatus = (arr): ('' | 'checked' | 'indeterminate') => {
        if (arr.length === 0) return ''; // 全不选
        let checked = false;
        let noChecked = false;
        for (let i = 0, l = arr.length; i < l; i++) {
            if (checked && noChecked) break;
            const item = arr[i];
            if (item.disabled) continue;
            if (item.checked) {
                checked = true;
            } else {
                noChecked = true;
            }
        }
        if (checked && !noChecked) return 'checked'; // 全选
        if (checked && noChecked) return 'indeterminate'; // 半选
        return '';
    }

    useEffect(() => {
        const arr = leftData.filter((item) => item.checked)
        setLeftCount(arr.length);
        const leftType = calculationStatus(leftData);
        setleftChecked(leftType);
        setActionRightStyle(leftType === 'indeterminate' || leftType === 'checked' ? 'on' : '')
        const rArr = rightData.filter((item) => item.checked)
        setRightCount(rArr.length);
        const rightType = calculationStatus(rightData);
        setrightChecked(rightType);
        setActionLeftStyle(rightType === 'indeterminate' || rightType === 'checked' ? 'on' : '')
    }, [leftData, rightData])

    return <div className={clsx(`${$prefixCls}-transfer`, className)} style={style}>
        <div className="box">
            <div className="box-header">
                <Checkbox
                    key={1}
                    label={titles !== undefined ? titles[0] : intl({id: 'left'})} // 左侧
                    size="medium"
                    checked={leftChecked === 'checked'}
                    indeterminate={leftChecked === 'indeterminate'}
                    onChange={(e) => {
                        queryAll(e, 'left')
                    }}
                />
                <div className="count">
                    {leftCount}/{leftData.length}
                </div>
            </div>
            <Search
                btnType="inside"
                placeholder={intl({id: 'searchPlaceholder'})} // 请输入搜索内容
                showBtn={false}
                rightIcon={<SearchIcon/>}
                onChange={(e) => {
                    let arr = e?.split('') ?? [];
                    onSearch(arr, 'left')

                }}
                allowClear={false}
            />
            <div className="context">
                {
                    leftData.map((item, index) => {
                        return (
                            <div
                                className={clsx('item', item.disabled && 'item-disabled')}
                                key={item.name}
                                onClick={(e) => {
                                    if (item.disabled) return;
                                    onchange(e, !item.checked, index, 'left')
                                }}
                            >
                                <Checkbox
                                    size="medium"
                                    checked={item.checked}
                                    disabled={item.disabled}
                                />
                                <div className="item-label">
                                    <AutoTips>{item.name}</AutoTips>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
        <div className="moveBtn">
            <Button.IconButton
                className={'btn btn-right'}
                variant={'outlined'}
                disabled={actionRightStyle !== 'on'}
                toolTipTitle={actionRightStyle !== 'on' ? intl({id: 'rightBtnTips'}) : ''}
                TooltipProps={{
                    arrow: false,
                    placement: 'bottomRight'
                }}
                onClick={() => {
                    onMove("right")
                }}
            >
                <Right/>
            </Button.IconButton>
            <Button.IconButton
                className={'btn btn-left'}
                variant={'outlined'}
                disabled={actionLeftStyle !== 'on'}
                toolTipTitle={actionLeftStyle !== 'on' ? intl({id: 'leftBtnTips'}) : ''}
                TooltipProps={{
                    arrow: false,
                    placement: 'bottomRight'
                }}
                onClick={() => {
                    onMove('left')
                }}
            >
                <Left/>
            </Button.IconButton>
        </div>
        <div className="box">
            <div className="box-header">
                <Checkbox
                    label={titles !== undefined ? titles[1] : intl({id: 'right'})} // 右侧
                    size="medium"
                    checked={rightChecked === 'checked'}
                    indeterminate={rightChecked === 'indeterminate'}
                    onChange={(e) => {
                        queryAll(e, 'right')
                    }}
                />
                <div className="count">
                    {rightCount}/{rightData.length}
                </div>
            </div>
            <Search
                btnType="inside"
                placeholder={intl({id: 'searchPlaceholder'})} // 请输入搜索内容
                showBtn={false}
                rightIcon={<SearchIcon/>}
                onChange={(e) => {
                    let arr = e?.split('') ?? [];
                    onSearch(arr, 'right')

                }}
                allowClear={false}
            />
            <div className="context">
                {
                    rightData.map((item, index) => {
                        return (
                            <div
                                className={clsx('item', item.disabled && 'item-disabled')}
                                key={item.name}
                                onClick={(e) => {
                                    if (item.disabled) return;
                                    onchange(e, !item.checked, index, 'right')
                                }}
                            >
                                <Checkbox
                                    size="medium"
                                    checked={item.checked}
                                    disabled={item.disabled}
                                />
                                <div className="item-label">
                                    <AutoTips>{item.name}</AutoTips>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    </div>
}

export default Transfer;
