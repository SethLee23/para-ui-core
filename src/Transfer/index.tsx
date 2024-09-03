/*
 * @Author: yanshaofeng
 * @Date: 2021-11-01 13:45:39
 * @LastEditTime: 2021-11-23 18:57:24
 * @LastEditors: Please set LastEditors
 * @Description: 穿梭框
 * @FilePath: \para-ui-core\src\Transfer\index.tsx
 */
import React, { useState, useEffect, useCallback, CSSProperties, ReactNode } from 'react';
import clsx from 'clsx';
import Button from '../Button';
import Left from '@para-ui/icons/Left';
import Right from '@para-ui/icons/Right';
import Up from '@para-ui/icons/Up';
import Down from '@para-ui/icons/Down';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { $prefixCls } from '../GlobalContext/constant';
import Box, { ItemDataProps, Sortablejs } from './box';
import { debounce } from '../ComboSelect/utils';
import './style/index.scss';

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
    value?: Array<string>;
    onChange?: (data: Array<string>) => void;
    onSort?: (data: Array<string>) => void;
    titles?: Array<string>;
    trim?: boolean;
    multiple?: boolean;
    rightIcon?: (item: ItemDataProps) => ReactNode;
    render?: (data: ItemDataProps) => void;
    customKey?: string;
    disabled?: boolean;
}
export const Transfer = (props: TransferProps) => {
    const intl = useFormatMessage('Transfer', localeJson);
    const {
        data = [],
        value,
        customKey = 'key',
        onChange,
        titles = [intl({ id: 'left' }), intl({ id: 'right' })], // ['左侧', '右侧']
        className,
        style = { width: '298px' },
        onSort,
        trim = false,
        multiple = true,
        rightIcon,
        render = item => {},
        disabled
    } = props;
    const [leftData, setLeftData] = useState<ItemDataProps[]>([]);
    const [rightData, setRightData] = useState<ItemDataProps[]>([]);
    const [leftCount, setLeftCount] = useState<number[]>([]);
    const [rightCount, setRightCount] = useState<number[]>([]);

    const [fluctuationPosition, setFluctuationPosition] = useState<number | undefined>();
    const [fluctuationOrther, setFluctuationOrther] = useState<number | undefined>();
    const [animationsLock, setAnimationLock] = useState(false);

    const onchange = useCallback(
        (e, bol: boolean, index: number, direction: 'left' | 'right', multiple: boolean) => {
            if (direction === 'left') {
                !multiple && leftData.forEach(item => (item.checked = false));
                leftData[index].checked = bol;
                setLeftData([...leftData]);
            } else {
                !multiple && rightData.forEach(item => (item.checked = false));
                rightData[index].checked = bol;
                setRightData([...rightData]);
            }
        },
        [leftData, rightData]
    );

    const queryAll = useCallback(
        (checked, direction) => {
            if (direction === 'left') {
                leftData.forEach(item => {
                    if (!item.disabled && !item.hide && !disabled) item.checked = checked;
                });
                setLeftData([...leftData]);
            } else {
                rightData.forEach(item => {
                    if (!item.disabled && !item.hide  && !disabled) item.checked = checked;
                });
                setRightData([...rightData]);
            }
        },
        [leftData, rightData]
    );

    const inverse = useCallback(
        direction => {
            if (direction === 'left') {
                leftData.forEach(item => {
                    if (!item.disabled && !item.hide  && !disabled) item.checked = !item.checked;
                });
                setLeftData([...leftData]);
            } else {
                rightData.forEach(item => {
                    if (!item.disabled && !item.hide && !disabled) item.checked = !item.checked;
                });
                setRightData([...rightData]);
            }
        },
        [leftData, rightData]
    );

    const onMove = (direction: 'left' | 'right') => {
        let newData = [];
        if (direction === 'left') {
            newData = [...rightData];
            newData.forEach(item => {
                if (item?.checked && !item?.hide) {
                    item.checked = false;
                    leftData.push(item);
                    rightData.splice(rightData.indexOf(item), 1);
                }
            });
        } else {
            newData = [...leftData];
            newData.forEach(item => {
                if (item?.checked && !item?.hide) {
                    item.checked = false;
                    rightData.push(item);
                    leftData.splice(leftData.indexOf(item), 1);
                }
            });
        }
        setLeftData([...leftData]);
        setRightData([...rightData]);
        const rArr: string[] = [];
        rightData.forEach(item => {
            rArr.push(item[customKey]);
        });
        onChange?.(rArr);
    };
    // 上下移动
    const fluctuation = (direction: 'up' | 'down') => {
        setAnimationLock(true);
        if (direction == 'up') {
            // setFluctuationPosition(rightCount[0] - 1)
            // setFluctuationOrther(rightCount[0])
            // setTimeout(() => {
            setRightData(pre => {
                // setFluctuationPosition(undefined)
                // setFluctuationOrther(undefined)
                rightCount.forEach(item => {
                    pre.splice(item - 1, 0, ...pre.splice(item, 1));
                });
                setAnimationLock(false);
                const rArr: string[] = [];
                pre.forEach(item => {
                    rArr.push(item[customKey]);
                });
                onSort?.([...rArr]);
                onChange?.([...rArr]);
                return [...pre];
            });
            // }, 400)
        } else {
            // setFluctuationPosition(rightCount[0])
            // setFluctuationOrther(rightCount[0] + 1)
            // setTimeout(() => {
            setRightData(pre => {
                // setFluctuationPosition(undefined)
                // setFluctuationOrther(undefined)
                rightCount.reverse().forEach(item => {
                    pre.splice(item + 1, 0, ...pre.splice(item, 1));
                });
                setAnimationLock(false);
                const rArr: string[] = [];
                pre.forEach(item => {
                    rArr.push(item[customKey]);
                });
                onSort?.([...rArr]);
                onChange?.([...rArr]);
                return [...pre];
            });
            // }, 400)
        }
    };

    const onSearch = debounce((e: string, direction: 'left' | 'right') => {
        const str = trim ? e.toUpperCase().trim() : e.toUpperCase();
        if (direction === 'left') {
            leftData.forEach((item: ItemDataProps) => {
                item.hide = false;
                const name: string = (item.name || '').toUpperCase();
                const description: string = (item.description || '').toUpperCase();
                if (!(name.indexOf(str) !== -1 || description.indexOf(str) !== -1)) {
                    item.hide = true;
                }
            });
            setLeftData([...leftData]);
        } else {
            rightData.filter((item: ItemDataProps) => {
                item.hide = false;
                const name: string = (item.name || '').toUpperCase();
                const description: string = (item.description || '').toUpperCase();
                if (!(name.indexOf(str) !== -1 || description.indexOf(str) !== -1)) {
                    item.hide = true;
                }
            });
            setRightData([...rightData]);
        }
    }, 500);

    const onEndSort = useCallback((oldIndex, newIndex) => {
        setRightData(pre => {
            pre.splice(newIndex, 0, ...pre.splice(oldIndex, 1));
            const rArr: string[] = [];
            pre.forEach(item => {
                rArr.push(item[customKey]);
            });
            onSort?.([...rArr]);
            onChange?.([...rArr]);
            return [...pre];
        });
    }, []);

    useEffect(() => {
        const rData: any = [];
        const lData = [];
        const leftData: Record<string, ItemDataProps> = {};
        data.forEach(item => {
            const key = item[customKey];
            render(item);
            leftData[key] = item;
        });
        value?.forEach(item => {
            if (leftData[item]) {
                rData.push(leftData[item]);
                delete leftData[item];
            }
        });
        for (const key in leftData) {
            lData.push(leftData[key]);
        }
        setRightData([...rData]);
        setLeftData([...lData]);
    }, [value, data]);

    useEffect(() => {
        const arr: number[] = [];
        leftData.forEach((item, index) => {
            if (item.checked && !item.hide) {
                arr.push(index);
            }
        });
        setLeftCount(arr);
        const rArr: number[] = [];
        rightData.forEach((item, index) => {
            if (item.checked && !item.hide) {
                rArr.push(index);
            }
        });
        setRightCount(rArr);
    }, [leftData, rightData]);

    return (
        <div className={clsx(`${$prefixCls}-transfer`, className, { [`${$prefixCls}-transfer-disabled`]: disabled })}>
            <div className={`${$prefixCls}-transfer-container`}>
                <Box
                    title={titles[0]}
                    queryAll={queryAll}
                    data={leftData}
                    style={style}
                    direction="left"
                    customKey={customKey}
                    rightIcon={rightIcon}
                    onchange={onchange}
                    multiple={multiple}
                    onMove={onMove}
                    inverse={inverse}
                    onSearch={onSearch}
                />
                <div className="moveBtn">
                    <Button.IconButton
                        className={'btn btn-right'}
                        disabled={leftCount.length <= 0 || disabled}
                        toolTipTitle={leftCount.length <= 0 ? intl({ id: 'rightBtnTips' }) : ''}
                        TooltipProps={{
                            arrow: false,
                            placement: 'bottomLeft'
                        }}
                        onClick={() => {
                            onMove('right');
                        }}
                    >
                        <Right />
                    </Button.IconButton>
                    <Button.IconButton
                        className={'btn btn-left'}
                        disabled={rightCount.length <= 0 || rightData[0]?.checked || animationsLock || disabled}
                        toolTipTitle={rightCount.length <= 0 || rightData[0]?.checked ? intl({ id: 'leftBtnTips' }) : ''}
                        TooltipProps={{
                            arrow: false,
                            placement: 'bottomLeft'
                        }}
                        onClick={() => {
                            fluctuation('up');
                        }}
                    >
                        <Up />
                    </Button.IconButton>
                    <Button.IconButton
                        className={'btn btn-left'}
                        disabled={rightCount.length <= 0 || rightData[rightData.length - 1]?.checked || animationsLock || disabled}
                        toolTipTitle={
                            rightCount.length <= 0 || rightData[rightData.length - 1]?.checked
                                ? intl({ id: 'leftBtnTips' })
                                : ''
                        }
                        TooltipProps={{
                            arrow: false,
                            placement: 'bottomLeft'
                        }}
                        onClick={() => {
                            fluctuation('down');
                        }}
                    >
                        <Down />
                    </Button.IconButton>
                    <Button.IconButton
                        className={'btn btn-left'}
                        disabled={rightCount.length <= 0 || disabled}
                        toolTipTitle={rightCount.length <= 0 ? intl({ id: 'leftBtnTips' }) : ''}
                        TooltipProps={{
                            arrow: false,
                            placement: 'bottomLeft'
                        }}
                        onClick={() => {
                            onMove('left');
                        }}
                    >
                        <Left />
                    </Button.IconButton>
                </div>
                <Box
                    title={titles[1]}
                    queryAll={queryAll}
                    data={rightData}
                    style={style}
                    direction="right"
                    customKey={customKey}
                    rightIcon={rightIcon}
                    onchange={onchange}
                    multiple={multiple}
                    onMove={onMove}
                    inverse={inverse}
                    fluctuationPosition={fluctuationPosition}
                    fluctuationOrther={fluctuationOrther}
                    onEndSort={onEndSort}
                    onSearch={onSearch}
                />
            </div>
        </div>
    );
};

export default Transfer;
export type IItemDataProps = ItemDataProps;
export const SSortablejs = Sortablejs;
