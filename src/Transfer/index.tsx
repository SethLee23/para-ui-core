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
import Drag from "@para-ui/icons/Drag";
import Sortable from 'sortablejs';

import Box, {ItemDataProps} from './box'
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
    style?: CSSProperties;
    data?: Array<ItemDataProps>;
    value?: Array<ItemDataProps>;
    onChange?: (data: Array<ItemDataProps>) => void;
    onSort?: (data: Array<ItemDataProps>) => void;
    titles?: Array<string>;
    trim?: boolean;
    multiple?: boolean;
}

export const Transfer = (props: TransferProps) => {
    const {
        data = [],
        value,
        onChange,
        titles=['左侧','右侧'], 
        className,
        style,
        onSort,
        trim = false,
        multiple = true
    } = props;
    const intl = useFormatMessage('Transfer', localeJson);
    const [leftData, setLeftData] = useState<ItemDataProps[]>(data);
    const [rightData, setRightData] = useState<ItemDataProps[]>([]);
    const [leftChecked, setleftChecked] = useState<string | boolean>(false);
    const [rightChecked, setrightChecked] = useState<string | boolean>(false);
    const [leftCount, setLeftCount] = useState<number[]>([]);
    const [rightCount, setRightCount] = useState<number[]>([]);
    const [actionLeftStyle, setActionLeftStyle] = useState('');
    const [actionRightStyle, setActionRightStyle] = useState('');

    const [fluctuationPosition, setFluctuationPosition] = useState<number | undefined>();
    const [fluctuationOrther, setFluctuationOrther] = useState<number | undefined>();
    const [animationsLock, setAnimationLock] = useState(false)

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
            !multiple && leftData.forEach((item)=> item.checked = false)
            leftData[index].checked = bol;
            setLeftData([...leftData]);
        } else {
            !multiple && rightData.forEach((item)=> item.checked = false)
            rightData[index].checked = bol;
            setRightData([...rightData]);
        }
    }, [leftData, rightData])

    const queryAll = useCallback((checked, direction) => {
        if (direction === 'left') {
            leftData.forEach(item => {
                if (!item.disabled && !item.hide) item.checked = checked;
            })
            setLeftData([...leftData]);
        } else {
            rightData.forEach(item => {
                if (!item.disabled && !item.hide) item.checked = checked;
            })
            setRightData([...rightData]);
        }
    }, [leftData, rightData]);

    const inverse = useCallback((direction) => {
      if (direction === 'left') {
          leftData.forEach(item => {
              if (!item.disabled && !item.hide) item.checked = !item.checked;
          })
          setLeftData([...leftData]);
      } else {
          rightData.forEach(item => {
              if (!item.disabled && !item.hide) item.checked = !item.checked;
          })
          setRightData([...rightData]);
      }
  }, [leftData, rightData]);
    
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
            })
        } else {
            newData = [...leftData];
            newData.forEach((item,index) => {
                if (item?.checked && !item?.hide) {
                    item.checked = false;
                    rightData.push(item);
                    leftData.splice(index, 1);
                }
            })
        }
        setLeftData([...leftData]);
        setRightData([...rightData]);
        onChange && onChange(rightData);
    }
    // 上下移动
    const fluctuation = (direction: 'up' | 'down')=>{
      setAnimationLock(true)
      if(direction == 'up'){
        setFluctuationPosition(rightCount[0]-1)
        setFluctuationOrther(rightCount[0])
        setTimeout(()=>{
          setRightData((pre)=>{
            setFluctuationPosition(undefined)
            setFluctuationOrther(undefined)
            pre.splice(rightCount[0]-1,0, ...pre.splice(rightCount[0],1))
            setAnimationLock(false)
            return [...pre]
          })
        },400)
      }else{
        setFluctuationPosition(rightCount[0])
        setFluctuationOrther(rightCount[0]+1)
        setTimeout(()=>{
          setRightData((pre)=>{
            setFluctuationPosition(undefined)
            setFluctuationOrther(undefined)
            pre.splice(rightCount[0]+1,0, ...pre.splice(rightCount[0],1) )
            setAnimationLock(false)
            return [...pre]
          })
        },400)
      }
    }

    const onSearch = (e: string, direction: 'left' | 'right') => {
        const str =trim?e.toUpperCase().trim(): e.toUpperCase();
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

    const onEndSort = useCallback((oldIndex,newIndex)=>{
      setRightData((pre)=>{
        pre.splice(newIndex,0 ,...pre.splice(oldIndex,1));
        onSort?.(pre);
        return [...pre]
      })
    },[])

    useEffect(() => {
        const arr: number[] = []
         leftData.forEach((item,index) => {
          if(item.checked && !item.hide){
            arr.push(index);
          }
        })
        setLeftCount(arr);
        const leftType = calculationStatus(leftData);
        setleftChecked(leftType);
        setActionRightStyle(leftType === 'indeterminate' || leftType === 'checked' ? 'on' : '')
        
        const rArr: number[] = []
        rightData.forEach((item,index) => {
          if(item.checked && !item.hide){
            rArr.push(index);
          }
        })
        setRightCount(rArr);
        const rightType = calculationStatus(rightData);
        setrightChecked(rightType);
        setActionLeftStyle(rightType === 'indeterminate' || rightType === 'checked' ? 'on' : '')
    }, [leftData, rightData])

    useEffect(() =>{
      var elRight = document.getElementById('ctx-right') as HTMLElement;
      var elLeft = document.getElementById('ctx-left') as HTMLElement;
      // new Sortable(elLeft,{
      //   animation: 150,
      //   sort: false,
      //   group: {
      //     name: 'shared',
      //     put: false,
      //   },
      //   onEnd: (evt)=>{
      //     console.log(555,evt.to === elRight)
      //     if(evt.to === elRight){
      //       let tmp: ItemDataProps[];
      //       setLeftData((pre)=>{
      //         tmp = pre.splice(evt.oldIndex as number, 1)
      //         console.log('left',pre)
      //         return pre
      //       })
      //       setRightData((pre)=>{
      //         pre.splice(evt.newIndex as number,0,...tmp)
      //         console.log('right',pre)
      //         return pre
      //       })
      //     }
      //   }
      // })
      new Sortable(elRight, {
        animation: 180,
        ghostClass: 'blue-background-class',
        handle: '.handle',
        group: 'shared',
        onEnd: (evt)=>{
          onEndSort(evt.oldIndex, evt.newIndex)
        }
      });
    },[])


    return <div className={clsx(`${$prefixCls}-transfer`, className)} style={style}>
        <Box title={titles[0]} queryAll={queryAll} data={leftData} 
          direction='left'
          onchange={onchange}
          onMove={onMove}
          inverse={inverse}
          onSearch={onSearch}/>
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
                disabled={rightCount.length <= 0 || rightData[0]?.checked || animationsLock}
                toolTipTitle={actionLeftStyle !== 'on' ? intl({id: 'leftBtnTips'}) : ''}
                TooltipProps={{
                    arrow: false,
                    placement: 'bottomRight'
                }}
                onClick={() => {
                  fluctuation('up')
                }}
            >
                <Up />
            </Button.IconButton>
            <Button.IconButton
                className={'btn btn-left'}
                variant={'outlined'}
                disabled={rightCount.length <= 0 || rightData[rightData.length-1]?.checked || animationsLock}
                toolTipTitle={actionLeftStyle !== 'on' ? intl({id: 'leftBtnTips'}) : ''}
                TooltipProps={{
                    arrow: false,
                    placement: 'bottomRight'
                }}
                onClick={() => {
                  fluctuation('down')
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
        <Box title={titles[1]} queryAll={queryAll} data={rightData} 
          direction='right'
          onchange={onchange}
          onMove={onMove}
          inverse={inverse}
          fluctuationPosition={fluctuationPosition}
          fluctuationOrther={fluctuationOrther}
          onSearch={onSearch}/>
    </div>
}

export default Transfer;
