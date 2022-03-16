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
        // {label: '图标', type: 'iframe', path: '/icons', url: 'http://fed.paraview.cn/para-ui-icons'},
        {label: '按钮', type: 'router', path: '/button', component: lazy(() => import('../view/button'))},
        {label: '按钮组', type: 'router', path: '/buttonGroup', component: lazy(() => import('../view/buttonGroup'))},
        {label: '容器', type: 'router', path: '/container', component: lazy(() => import('../view/container'))},
        {label: '滑动输入条', type: 'router', path: '/slider', component: lazy(() => import('../view/slider'))},
        {label: '步骤条', type: 'router', path: '/stepper', component: lazy(() => import('../view/stepper'))},
        {label: '开关', type: 'router', path: '/switch', component: lazy(() => import('../view/switch'))},
        {label: '标签页', type: 'router', path: '/tabs', component: lazy(() => import('../view/tabs'))},
        {label: '标签', type: 'router', path: '/tag', component: lazy(() => import('../view/tag'))},
        {label: '切换按钮', type: 'router', path: '/toggleButton', component: lazy(() => import('../view/toggleButton'))},
        {label: '文字提示', type: 'router', path: '/toolTip', component: lazy(() => import('../view/toolTip'))},
        {label: '时间轴', type: 'router', path: '/timeLine', component: lazy(() => import('../view/timeLine'))},
        {label: '全局提示', type: 'router', path: '/message', component: lazy(() => import('../view/message'))},
        {label: '超出省略', type: 'router', path: '/autoTips', component: lazy(() => import('../view/autoTips'))},
        {label: '输入框', type: 'router', path: '/textField', component: lazy(() => import('../view/textField'))},
        {label: '帮助提示', type: 'router', path: '/help', component: lazy(() => import('../view/help'))},
        {label: '弹出框', type: 'router', path: '/popover', component: lazy(() => import('../view/popover'))},
        {label: '颜色选择器', type: 'router', path: '/colorPicker', component: lazy(() => import('../view/colorPicker'))},
        {label: '抽屉', type: 'router', path: '/drawer', component: lazy(() => import('../view/drawer'))},
        {label: '对话框', type: 'router', path: '/modal', component: lazy(() => import('../view/modal'))},
        {label: '面包屑', type: 'router', path: '/breadcrumbs', component: lazy(() => import('../view/breadcrumbs'))},
        {label: '下拉框', type: 'router', path: '/select', component: lazy(() => import('../view/select'))},
        {label: '单选框', type: 'router', path: '/radio', component: lazy(() => import('../view/radio'))},
        {label: '多选框', type: 'router', path: '/checkbox', component: lazy(() => import('../view/checkbox'))},
        {label: '气泡确认框', type: 'router', path: '/popConfirm', component: lazy(() => import('../view/popConfirm'))},
        {label: '日期选择框', type: 'router', path: '/datePicker', component: lazy(() => import('../view/datePicker'))},
        {label: '时间选择框', type: 'router', path: '/timePicker', component: lazy(() => import('../view/timePicker'))},
        {label: '通知提醒框', type: 'router', path: '/notification', component: lazy(() => import('../view/notification'))},
        {label: '上传', type: 'router', path: '/upload', component: lazy(() => import('../view/upload'))},
        {label: '树形控件', type: 'router', path: '/tree', component: lazy(() => import('../view/tree'))},
        {label: '组合选择器', type: 'router', path: '/comboSelect', component: lazy(() => import('../view/comboSelect'))},
        {label: '超出自适应盒子', type: 'router', path: '/autoBox', component: lazy(() => import('../view/autoBox'))},
        {label: '国际化输入框', type: 'router', path: '/inputLang', component: lazy(() => import('../view/inputLang'))},
        {label: '数字输入框', type: 'router', path: '/inputNumber', component: lazy(() => import('../view/inputNumber'))},
        {label: 'loading', type: 'router', path: '/loading', component: lazy(() => import('../view/loading'))},
        {label: '菜单', type: 'router', path: '/menu', component: lazy(() => import('../view/menu'))},
        {label: '多值框', type: 'router', path: '/multiBox', component: lazy(() => import('../view/multiBox'))},
        {label: '单值框', type: 'router', path: '/singleBox', component: lazy(() => import('../view/singleBox'))},
        {label: '页头', type: 'router', path: '/pageHeader', component: lazy(() => import('../view/pageHeader'))},
        {label: '分页', type: 'router', path: '/pagination', component: lazy(() => import('../view/pagination'))},
        {label: '搜索', type: 'router', path: '/search', component: lazy(() => import('../view/search'))},
        {label: '表格', type: 'router', path: '/table', component: lazy(() => import('../view/table'))},
        {label: '走马灯', type: 'router', path: '/carousel', component: lazy(() => import('../view/carousel'))},
        {label: '折叠面板', type: 'router', path: '/collapse', component: lazy(() => import('../view/collapse'))},
        {label: '进度条', type: 'router', path: '/progress', component: lazy(() => import('../view/progress'))},
    ];
}

export default router;
