// 统一API管理，请求数据处理
import {Get} from '@paraview/lib';

export const getType =  ()=> Get({
    url: '/iconType',
    ctx: 'demo'
})
