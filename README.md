## 版本: 4.0.0-alpha
    para-ui/core@4.0.0-alpha 发布
        【lisq】
        【Upload】添加loading属性
        【确认框-Confirm】修复确认框国际化问题
        【Upload】ImageUpload 文案添加居中
        【表单-FormItem】移除console.log
        【穿梭框-Transfer】移除console.log
        【文档】tooltip 添加FAQ、tooltip 和 popConfirm 添加依赖 badge
        【国际化】国际化文档更新
        【para-ui/icons】添加 @para-ui/icons 依赖到 peerDependencies
        【文字提示-Tooltip】文字提示 arrow 默认值调整为 false，默认不展示
        【标签页-Tabs】修复标签页外层容器为布局为 flex box 时，容器被挤压的问题
        【文字提示-Tooltip】文字提示 arrow 默认值调整为 false，默认不展示
        【标签页-Tabs】修复标签页外层容器为布局为 flex box 时，容器被挤压的问题
        【标签页-Tabs】修复Tabs点击后未自动定位到对应模块
        【标签页-Tabs】修复IE11中Tabs出现滚动条问题、模块显示文字重叠，未展示省略收起功能
        【抽屉-Drawer】修复IE11中抽屉抖动问题、修复弹窗挂载异常问题
        【对话框-Modal】对话框图标和标题居中对齐
        【标签页-Tabs】修复IE11中Tabs出现滚动条问题、模块显示文字重叠，未展示省略收起功能
        【抽屉-Drawer】修复IE11中抽屉抖动问题、修复弹窗挂载异常问题
        【对话框-Modal】对话框图标和标题居中对齐
        【Upload】ImageUpload 修复上传时打开新tab问题
        【文字提示-Tooltip】调整tooltip换行规则
        【国际化-intl】修复表格total为0时展示英文问题
        【国际化-intl】重构intl逻辑，移除 new Function
         修复发布问题,添加构建失败停止发布脚本逻辑
        【抽屉-Drawer】解决抽屉中含有弹窗时，关闭弹窗悬浮在导航栏不展示弹窗的问题
        【通知提示框-Notification】支持移除closeIcon

        【linhd】
        【动态多值框-DynamicMultiBox】没有拖拽，valueList不生成chosen，selected字段
        【动态多值框-DynamicMultiBox】增加labelProps参数，用来修改标题
        【动态多值框-DynamicMultiBox】增加rowKey,用来自定义每行的唯一id
        【输入框-TextField】修复输入框存在焦点，点击输入框，触发onBlur事件
        【下拉框-Select】去除searchModel为inside，自动得到焦点，防止页面上下抖动
        【下拉框-Select】修复下拉框闪烁渲染
        【表格-Table】修改序号排序，过滤功能默认为关闭
        【表格-Table】加载更多按钮高度不对
        【表格-Table】增加表头过滤空状态
        【动态多值框-DynamicMultiBox】支持传入style,自定义样式
        【下拉框-Select】修改x被遮挡
        【容器-Container】增加top的层级
        【下拉框-Select】下拉输入模式，只有在safari浏览器且存在下拉浮层，输入框才延迟得到焦点
        【表格-Table】表格支持tbody行高设置
        【表格-Table】表格修改左下角每页总数显示错误
        【超出自适应盒子-AutoBox】增加trigger参数，moreCustomize函数类型抛出超出下标
        【动态多值框-DynamicMultiBox】增加deleteRender参数
        【表格-Table】修复表格左下角，全选全量数据不全问题
        【多值框-MultiBox】增加自定义输入框props
        【单值框-SingleBox】增加自定义输入框props
        【表格-Table】修复切换每页显示条数，根据（checkRememberPage参数）清空已选中数据
        【表格-Table】修改表格分页底部交互
        【输入框-TextField】修改placeholder交互，只要有值，不显示placeholder
        【表格-Table】增加分页右侧，刷新按钮，已选中条数展示
        【数字输入框-InputNumber】去除IE自带的X
        【下拉框-Select】增加获取焦点延迟，解决safari浏览器滚动问题
        【动态多值框-DynamicMultiBox】修复IE上面offset报错
        【分页-Pagination】解决开发报唯一key问题
        【下拉框-Select】修改IE上面下拉搜索框，带X问题，placeholder颜色问题
        【动态多值框-DynamicMultiBox】修复IE上面offset报错
        【表格-Table】修复下拉框下拉浮层上下抖动问题，去除延迟代码
        【表格-Table】修复表格自动计算页数失效问题
        【帮助-Help】修改图标颜色为D3
        【密码规则-PasswordRule】修改校验未通过的图标
        【国际化-intl】修复表格total为0时展示英文问题
        【动态多值框-DynamicMultiBox】修复下拉框 getPopupContainer 失效问题
        【动态多值框-DynamicMultiBox】修改disabledAdd无效
        【表单标题-Label】修改帮助提示svg样式
        【动态多值框-DynamicMultiBox】增加国际化
        【输入框-TextField】修改多行文本，IE限制长度数字展示不正常
        【选择器-Selector】修复IE11出现滚动条问题
        【国际化输入框-InputLang】限制key最大宽度，超出...
        【动态多值框-DynamicMultiBox】修复ie样式错乱问题
        【动态多值框-DynamicMultiBox】动态多值框支持可删除最后一条
        【表格-Table】修复表格刷新，重置第一页问题
        【表格-Table】修复部分safari浏览器表格加载更多错位的问题
        【密码校验-PasswordRules】密码校验规则增加onCheckAll
        【国际化输入框-InputLang】修改国际化输入框支持增加，删除按钮自定义，支持传入默认语言，语言列表支持对象形式，禁用key
        【多值框-MultiBox】disabled支持数组
        【下拉框-Select】修复浏览器缩放，下拉框超出+1计算错误
        【下拉选择器-SelectPicker】修复浏览器缩放，下拉选择器超出+1计算错误
        【输入框-TextField】修复输入框无法自动得到焦点
        【多值框-MultiBox】修复多值框删除渲染错乱
        【单值框-SingleBox】修复单值框删除渲染错乱
        【表格-Table】修改表格超出文字提示宽度
        【表格-Table】修复ie上面出现滚动条

        【zrh】
        【切换按钮-ToggleButton】导出ToggleButtonItemProps类型
        【分体式按钮-SplitButton】更新placement参数类型
        【组合选择器-ComboSelect】禁用表格刷新和已选条数
        【组合选择器-ComboSelect】新增实时搜索功能，调整图表位置
        【组合选择器-ComboSelect】自定义渲染输入框内容
        【提示信息-Message】支持单独使用MessageBar

        【hnj】
        【标签-tag】增加autoTips参数tipMaxWidth(提示最大高度)暴露
        【组织树-tree】增加autoTips参数tipMaxWidth(提示最大高度)暴露
        【级联选择器-Cascader】级联选择器增加dropdownClassName,className字段,修改组件样式,组件暴露clearValue函数清空组件值 (这一条无用，v4级联重构value受控)
        【穿梭框-Transfer】搜索添加防抖处理，搜索渲染不再反复渲染节点，避免数据过多引起的bug
        【组织树-Tree】修改组织树icon和title不在同一行的问题
        【表单-Form】表单校验国际化
        【表单-Form】修复当单选框组的的值是boolean的时候，设置默认值为fasle选中不了的问题
        【表单-Form】修改表单校验文案

