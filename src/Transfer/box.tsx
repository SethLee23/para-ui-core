import React, {useState,useEffect} from 'react';
import {Checkbox} from '../Checkbox';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {Search} from '../Search';
import SearchIcon from '@para-ui/icons/Search';
import clsx from "clsx";
import { useClick } from './useClick';
import AutoTips from '../AutoTips';
import Button from '../Button';
import Drag from "@para-ui/icons/Drag";

interface IBox {
  title: string;
  data: ItemDataProps[];
  onSearch: (e: string, direction: 'left' | 'right') => void;
  onchange:(e: any, bol: boolean, index: number, direction: 'left' | 'right') => void;
  onMove: (direction: 'left' | 'right') => void;
  queryAll:(e: any, direction: any) => void;
  inverse: (direction: any) => void;
  direction: 'left' | 'right';
  fluctuationPosition?: number;
  fluctuationOrther?: number;
}
export interface ItemDataProps {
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
  // 选项颜色
  tagColor?: string
  //

  [name: string]: any;
}

export const Box = (props:IBox)=>{
  const {
    title,data,onSearch,onchange,onMove,queryAll,inverse,direction,fluctuationPosition,
    fluctuationOrther
  } = props
  const intl = useFormatMessage('Transfer', localeJson);
  const [checkCount, setCheckCount] = useState<number[]>([]);

  useEffect(()=>{
    const arr: number[] = []
    data.forEach((item,index) => {
        if(item.checked && !item.hide){
          arr.push(index);
        }
      })
   setCheckCount(arr);
  },[data])


  const handler = useClick((e:Event,index: number,item:ItemDataProps)=>{
    if (item.disabled) return;
    onchange(e, !item.checked, index, direction)
  },(e:Event,index: number,item:ItemDataProps)=>{
    if (item.disabled) return;
    onchange(e, true, index, direction)
    onMove(direction === "right"? 'left': 'right')
  })

  return <div className="box">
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
  <div className="context" id={`ctx-${direction}`}>
      {
          data.map((item: ItemDataProps, index: number) => {
              if (item.hide) return null;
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
                      {direction === 'right' ?<div className='handle'><Drag/></div>: null}
                  </div>
              )
          })
      }
  </div>
  <div className='footer'>
    <Button variant="text" className={`${checkCount.length !== data.length ? '': 'btn-on'}`} 
      onClick={()=>{
      queryAll(checkCount.length !== data.length,direction)
    }}>
      全选
    </Button>
    <Button variant="text" className={`${checkCount.length ===0 || checkCount.length === data.length ? 'btn-off': ''}`}
    disabled={checkCount.length ===0 || checkCount.length === data.length}
    onClick={()=>{
        inverse(direction)
    }}>
      反选
    </Button>
    <div className="count">
          {checkCount.length}/{data.length}
      </div>
  </div>
</div>
}

export default Box;