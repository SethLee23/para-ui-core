// 异步路由数据

import {FunctionComponent, lazy} from "react";

export interface RouterConfig {
    label: string,
    type: 'router' | 'iframe' | 'snack' | 'snackPage' | 'redirect'
    path: string // 通用 路由Hash
    url?: string // iframe | iframe | snackPage 模式
    component?: FunctionComponent // router | redirect 模式 两种模式实现方式相同，为了渲染菜单过滤重定向
    snackType?: string // snack分类
}

export const router = async (): Promise<Array<RouterConfig>> => {
    return [
        {label: '主页', type: 'router', path: '/home', component: lazy(() => import('../view/home'))},
        {label: '按钮', type: 'router', path: '/button', component: lazy(() => import('../view/button'))},
        {label: '滑动输入条', type: 'router', path: '/slider', component: lazy(() => import('../view/slider'))},
        {label: '步骤条', type: 'router', path: '/stepper', component: lazy(() => import('../view/stepper'))},
        {label: '开关', type: 'router', path: '/switch', component: lazy(() => import('../view/switch'))},
    ];
}

export default router;
