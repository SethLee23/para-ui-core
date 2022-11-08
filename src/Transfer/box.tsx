import React, {useState,useEffect,useRef,LegacyRef, ReactNode,CSSProperties} from 'react';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {Search} from '../Search';
import SearchIcon from '@para-ui/icons/Search';
import clsx from "clsx";
import { useClick } from './useClick';
import AutoTips from '../AutoTips';
import Button from '../Button';
import Drag from "@para-ui/icons/Drag";
import Sortable from 'sortablejs';
interface IBox {
  title: string;
  data: ItemDataProps[];
  // 是否支持多选
  multiple: boolean;
  // 搜索句柄
  onSearch: (e: string, direction: 'left' | 'right') => void;
  // 右侧框内值修改后回调
  onchange:(e: any, bol: boolean, index: number, direction: 'left' | 'right', multiple: boolean) => void;
  // 移动触发句柄
  onMove: (direction: 'left' | 'right') => void;
  // 全选函数
  queryAll:(e: any, direction: any) => void;
  //反选函数
  inverse: (direction: any) => void;
  //穿梭方向
  direction: 'left' | 'right';
  //拖动动画
  fluctuationPosition?: number;
  fluctuationOrther?: number;
  //拖动后触发
  onEndSort?: (oldIndex: any, newIndex: any) => void
  //右侧icon
  rightIcon: ReactNode
  //icon点击回调
  onRightClick: (event: any) => void;
  //自定义样式
  style: CSSProperties | undefined;
  //
  render: (item: ItemDataProps)=>void;
}
export interface ItemDataProps {
  /** 唯一值,用来过滤 */
  key: string;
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
  // 选项颜色
  tagColor?: string

  [name: string]: any;
}

export const Box = (props:IBox)=>{
  const {
    title,data,onSearch,onchange,onMove,queryAll,inverse,direction,fluctuationPosition,
    fluctuationOrther,onEndSort,multiple,rightIcon,onRightClick,style,render
  } = props
  const intl = useFormatMessage('Transfer', localeJson);
  const [checkCount, setCheckCount] = useState<number[]>([]);
  let [disabledCount, setDisabledCount] = useState(0);
  const ref = useRef()

  useEffect(()=>{
    const arr: number[] = []
    let count = 0
    data.forEach((item,index) => {
        if(item.checked && !item.hide){
          arr.push(index);
        }
        if(item.disabled || item.hide){
          count ++
        }
      })
      setDisabledCount(count)
   setCheckCount(arr);
  },[data])

  useEffect(() =>{
    if(direction == 'right'){
      new Sortable(ref.current as unknown as HTMLElement, {
        animation: 180,
        ghostClass: 'blue-background-class',
        handle: '.handle',
        onEnd: (evt)=>{
          onEndSort?.(evt.oldIndex, evt.newIndex)
        }
      });
    }
  },[])


  const handler = useClick((e:Event,index: number,item:ItemDataProps)=>{
    if (item.disabled) return;
    onchange(e, !item.checked, index, direction,multiple)
  },(e:Event,index: number,item:ItemDataProps)=>{
    if (item.disabled) return;
    onchange(e, true, index, direction, false)
    onMove(direction === "right"? 'left': 'right')
  })

  return <div className="box" style={style}>
      <div className="box-header">{title}</div>
        <Search
            btnType="inside"
            placeholder={intl({id: 'searchPlaceholder'})} // 请输入搜索内容
            showBtn={false}
            rightIcon={<SearchIcon />}
            rightIconExist={true}
            onChange={(val: string) => {
                onSearch(val, direction)
            }}
            allowClear={false}
        />
        <div className="context" ref={ref as unknown as LegacyRef<HTMLDivElement> | undefined}>
            {
                data.map((item: ItemDataProps, index: number) => {
                    if (item.hide) return null;
                    render(item);
                    return (
                        <div
                            className={clsx('item', item.disabled && 'item-disabled',item.checked && 'item-checked',fluctuationPosition===index && 'item-fluctuation', fluctuationOrther === index && 'item-fluctuationOrther')}
                            style={item.tagColor ? {borderLeft: `4px solid ${item.tagColor}`}: undefined}
                            key={item.key || item.name}
                            onClick={(e) => {
                              handler(e,index,item);
                            }}
                        >
                            <div className='item-label'>
                                <AutoTips>{item.name || item.key}</AutoTips>
                            </div>
                            {rightIcon ? 
                              <div className='right-icon' onClick={()=>{!item.disabled && onRightClick(item)}}>
                                {rightIcon}
                              </div>
                             :null}
                            {direction === 'right' ?<div className='handle'><Drag/></div>: null}
                        </div>
                    )
                })
            }
        </div>
        <div className='footer'>
          <Button variant="text" className={`${checkCount.length === data.length-disabledCount && data.length >  0 ? 'btn-on': ''}`}
            onClick={()=>{
            queryAll(checkCount.length !== data.length - disabledCount,direction)
          }}>
            {/*全选*/}
            {intl({id: 'allCheck'})}
          </Button>
          <Button variant="text" className={`${checkCount.length ===0 || checkCount.length === data.length - disabledCount ? 'btn-off': ''}`}
          disabled={checkCount.length ===0 || checkCount.length === data.length - disabledCount}
          onClick={()=>{
              inverse(direction)
          }}>
            {/*反选*/}
            {intl({id: 'inVertCheck'})}
          </Button>
          <div className="count">
                {checkCount.length}/{data.length}
            </div>
        </div>
      </div>
}

export default Box;
export const Sortablejs = Sortable
