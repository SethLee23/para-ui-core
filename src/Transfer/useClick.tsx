import React, {useRef} from 'react';
// 第一个参数为单击事件函数 第二个参数为双击事件函数
type Iclick = Function;



export const useClick = (callback: Iclick, doubleCallback: Function) => {
  const clickRef = useRef<any>({ clickCount: 0, time: 0, timer: null })
  return (...args: unknown[]) => {
    clickRef.current.clickCount += 1
    clickRef.current.time = Date.now()
    clickRef.current.timer = setTimeout(() => {
      if (
        Date.now() - clickRef.current.time <= 400 &&
        clickRef.current.clickCount === 2
      ) {
        doubleCallback && doubleCallback.apply(null, args)
      }
      if (clickRef.current.clickCount === 1) {
        callback && callback.apply(null, args)
      }
      clearTimeout(clickRef.current.timer)
      clickRef.current.clickCount = 0
    }, 200)
  }
}
// const onLabelClick = useClick(
//   () => {
//     console.log('单击事件触发了')
//   },
//   () => {
//     console.log('双击事件触发了')
//   }
// )
// ;<label onClick={() => onLabelClick(item)} htmlFor={item.id}>
//   {' '}
//   {item.name}{' '}
// </label>
