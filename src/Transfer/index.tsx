/*
 * @Author: yanshaofeng
 * @Date: 2021-11-01 13:45:39
 * @LastEditTime: 2021-11-23 18:57:24
 * @LastEditors: Please set LastEditors
 * @Description: 穿梭框
 * @FilePath: \para-ui-core\src\Transfer\index.tsx
 */
import React, {useState, useEffect, useCallback,CSSProperties} from 'react';
import clsx from "clsx";
import {Checkbox} from '../Checkbox';
import {Search} from '../Search';
import AutoTips from '../AutoTips';
import Button from '../Button';
import SearchIcon from '@para-ui/icons/Search';
import Left from "@para-ui/icons/Left";
import Right from "@para-ui/icons/Right";
import Up from "@para-ui/icons/Up";
import Down from "@para-ui/icons/Down";
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {$prefixCls} from '../GlobalContext/constant';
import {ArrayToObject} from '@paraview/lib';
import './style/index.scss'

interface ItemDataProps {
    /** 唯一值,用来过滤 */
    key?: string;
    /** 显示名 */
    name?: string;
    /** 描述 */
    description?: string;
    /** 是否选中 */
    checked?: boolean;
    /** 是否禁用 */
    disabled?: boolean;
    /** 是否隐藏 */
    hide?: boolean;

    [name: string]: any;
}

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
    style?: CSSProperties;
    data?: Array<ItemDataProps>;
    value?: Array<ItemDataProps>;
    onChange?: (data: Array<ItemDataProps>) => void;
    titles?: Array<string>;
}

export const Transfer = (props: TransferProps) => {
    const {
        data = [],
        value,
        onChange,
        titles,
        className,
        style
    } = props;
    const intl = useFormatMessage('Transfer', localeJson);
    const [leftData, setLeftData] = useState<ItemDataProps[]>(data);
    const [rightData, setRightData] = useState<ItemDataProps[]>([]);
    const [leftChecked, setleftChecked] = useState('');
    const [rightChecked, setrightChecked] = useState('');
    const [leftCount, setLeftCount] = useState(0);
    const [rightCount, setRightCount] = useState(0);
    const [actionLeftStyle, setActionLeftStyle] = useState('');
    const [actionRightStyle, setActionRightStyle] = useState('');

    useEffect(() => {
        if (value) {
            setRightData([...value]);
            filterLeftData([...value]);
        }
    }, [value])

    /**
     * @description 过滤左边数据
     * @param arr {ItemDataProps} 右边数据源
     * */
    const filterLeftData = (arr: ItemDataProps[]) => {
        const keyJson: Record<string, ItemDataProps> = ArrayToObject('key', arr);
        const nameJson: Record<string, ItemDataProps> = ArrayToObject('name', arr);
        const handArr: ItemDataProps[] = [];
        const leftArr: ItemDataProps[] = props.data || []
        for (let i = 0, l = leftArr.length; i < l; i++) {
            const item: ItemDataProps = leftArr[i];
            const key: string = item.key || item.name || '';
            if (key && (keyJson[key] || nameJson[key])) continue;
            handArr.push(item)
        }
        setLeftData(handArr);
    }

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
                if (!item.disabled && !item.hide) item.checked = e.target.checked;
            })
            setLeftData([...leftData]);
        } else {
            rightData.forEach(item => {
                if (!item.disabled && !item.hide) item.checked = e.target.checked;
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
                if (item.checked && !item.hide) {
                    item.checked = false;
                    leftData.push(item);
                    rightData.splice(rightData.indexOf(item), 1);
                }
            })

        } else {
            newData = [...leftData];
            newData.forEach(item => {
                if (item.checked && !item.hide) {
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

    const onSearch = (e: string, direction: 'left' | 'right') => {
        const str = e.toUpperCase();
        if (direction === 'left') {
            leftData.forEach((item: ItemDataProps) => {
                item.hide = false;
                const name: string = (item.name || '').toUpperCase()
                const description: string = (item.description || '').toUpperCase()
                if (!(name.indexOf(str) !== -1 || description.indexOf(str) !== -1)) {
                    item.hide = true;
                }
            });
            setLeftData([...leftData])
        } else {
            rightData.filter((item: ItemDataProps) => {
                item.hide = false;
                const name: string = (item.name || '').toUpperCase()
                const description: string = (item.description || '').toUpperCase()
                if (!(name.indexOf(str) !== -1 || description.indexOf(str) !== -1)) {
                    item.hide = true;
                }
            });
            setRightData([...rightData])
        }
    }

    /**
     * 计算全选,半选
     * @return {'' | 'checked' | 'indeterminate'} 全不选 / 全选 / 半选
     * */
    const calculationStatus = (arr: ItemDataProps): ('' | 'checked' | 'indeterminate') => {
        if (arr.length === 0) return ''; // 全不选
        let checked = false;
        let noChecked = false;
        for (let i = 0, l = arr.length; i < l; i++) {
            if (checked && noChecked) break;
            const item = arr[i];
            if (item.disabled || item.hide) continue;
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
        const arr = leftData.filter((item) => item.checked && !item.hide)
        setLeftCount(arr.length);
        const leftType = calculationStatus(leftData);
        setleftChecked(leftType);
        setActionRightStyle(leftType === 'indeterminate' || leftType === 'checked' ? 'on' : '')
        const rArr = rightData.filter((item) => item.checked && !item.hide)
        setRightCount(rArr.length);
        const rightType = calculationStatus(rightData);
        setrightChecked(rightType);
        setActionLeftStyle(rightType === 'indeterminate' || rightType === 'checked' ? 'on' : '')
    }, [leftData, rightData])

    return <div className={clsx(`${$prefixCls}-transfer`, className)} style={style}>
        <div className="box">
            <div className="box-header">
                <Checkbox
                    label={titles !== undefined ? titles[0] : intl({id: 'left'})} // 左侧
                    size="medium"
                    checked={leftChecked === 'checked'}
                    indeterminate={leftChecked === 'indeterminate'}
                    onChange={(e) => {
                        queryAll(e, 'left')
                    }}
                />
            </div>
            <Search
                btnType="inside"
                placeholder={intl({id: 'searchPlaceholder'})} // 请输入搜索内容
                showBtn={false}
                rightIcon={<SearchIcon />}
                onChange={(val: string) => {
                    onSearch(val, 'left')

                }}
                allowClear={false}
            />
            <div className="context">
                {
                    leftData.map((item: ItemDataProps, index: number) => {
                        if (item.hide) return null;
                        return (
                            <div
                                className={clsx('item', item.disabled && 'item-disabled')}
                                key={item.key || item.name}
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
                                    <AutoTips>{item.name || item.key}</AutoTips>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            <div className='footer'>
              <Button variant="text" onClick={()=>queryAll({target: {}},'left',)}>
                全选
              </Button>
              <Button variant="text">
                反选
              </Button>
              <div className="count">
                    {leftCount}/{leftData.length}
                </div>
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
                <Right />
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
                <Up />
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
                <Down />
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
                <Left />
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
            </div>
            <Search
                btnType="inside"
                placeholder={intl({id: 'searchPlaceholder'})} // 请输入搜索内容
                showBtn={false}
                rightIcon={<SearchIcon />}
                onChange={(val: string) => {
                    onSearch(val, 'right')

                }}
                allowClear={false}
            />
            <div className="context">
                {
                    rightData.map((item: ItemDataProps, index: number) => {
                        if (item.hide) return null;
                        return (
                            <div
                                className={clsx('item', item.disabled && 'item-disabled')}
                                key={item.key || item.name}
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
                                    <AutoTips>{item.name || item.key}</AutoTips>
                                </div>
                            </div>
                        )
                    })
                }
            </div>
            <div className='footer'>
              <Button variant="text">
                全选
              </Button>
              <Button variant="text">
                反选
              </Button>
              <div className="count">
                    {rightCount}/{rightData.length}
                </div>
            </div>
        </div>
    </div>
}

export default Transfer;
