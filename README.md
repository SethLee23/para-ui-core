## 🎉 para-ui/core@4.0.78 发布

🔧【Bugfix】

-   【表格-Table】修复在大屏幕下,table的slider计算错误的问题;Empty国际化文案调整为clear

## 🎉 para-ui/core@4.0.77 发布

🔧【Bugfix】

-   【下拉选择器-SelectorPicker】增加overlayClassName参数
-   【菜单-Menu】修复菜单在safari滚动卡顿问题

## 🎉 para-ui/core@4.0.76 发布

🔧【Bugfix】

-   【表格-Table】新增onRefreshCallback事件，修复表格空状态恢复默认width不正确问题
-   【下拉框-Select】修复清空按钮被遮挡

## 🎉 para-ui/core@4.0.75 发布

🔧【Bugfix】

-   【树形控件-Tree】更改handleTreeNodeMEnter事件中判断 className 的逻辑，避免因 className 类型变化导致的错误

## 🎉 para-ui/core@4.0.74 发布

🔧【Feature】

-   【动态多值框-DynamicMultiBox】调整新增的国际化文案

## 🎉 para-ui/core@4.0.73 发布

🔧【Bugfix】

-   【上传-Upload】上传文件名称较长时无截断省略号问题修复

## 🎉 para-ui/core@4.0.72 发布

🔧【Bugfix】

-   【时间选择器-RangePicker】修复选中后再次展开错位，hover 后恢复原位置

## 🎉 para-ui/core@4.0.71 发布

🔧【Feature】

- 【表格-Table】支持泛型，自动推断列数据类型
```typescript
// 定义用户数据类型接口
interface UserData {
    id: string;
    name: string;
    age: number;
}
const userHeadData: HeadDataProps<UserData>[] = [
    {
        name: 'id',
        label: 'ID',
        selected: true,
        width: '80px'
    },
    {
        name: 'name',
        label: '姓名',
        selected: true,
        render: row => {
            // 这里row参数自动推断为UserData类型，有完整的类型提示
            return <Tag color={row.isActive ? 'green' : 'red'}>{row.name}</Tag>;
        }
    }
];
```

## 🎉 para-ui/core@4.0.70 发布

🔧【Feature】

-   【表格-Table】新增表格列信息事件

## 🎉 para-ui/core@4.0.69 发布

🔧【Bugfix】

-   【选择器-Selector】禁用不控制下级按钮

## 🎉 para-ui/core@4.0.68 发布

🔧【Bugfix】

-   【树形控件-Tree】修复半选框在禁用态下样式异常的问题

## 🎉 para-ui/core@4.0.67 发布

🎁【Feature】

-   【选择器-Selector】新增内容区头部插槽自定义渲染

## 🎉 para-ui/core@4.0.66 发布

🔧【Bugfix】

-   【表单-FieldForm】修复 labelProps 的 required 属性无效问题

## 🎉 para-ui/core@4.0.65 发布

🔧【Bugfix】

-   【上传-Upload】修复图标对齐

## 🎉 para-ui/core@4.0.64 发布

🔧【Bugfix】

-   【上传-Upload】修复上传时可以操作删除操作

## 🎉 para-ui/core@4.0.63 发布

🎁【Feature】

-   【动态多值框-DynamicMultiBox】新增自定义操作按钮支持

🎁【Feature】

-   【国际化输入框-InputLang】增加长度限制参数
-   【卡片-Card】修复外容器改变宽度，不重新计算

## 🎉 para-ui/core@4.0.61 发布

🎁【Feature】

-   【超出省略-AutoTips】多行超出，监听事件替换 useResizeObserver
-   【数字输入框-InputNumber】增加前后缀参数 addonAfter,addonBefore

## 🎉 para-ui/core@4.0.60 发布

🎁【Feature】

-   【下拉选择器-SelectorPicker】去除下拉选择器边框

## 🎉 para-ui/core@4.0.59 发布

🎁【Feature】

-   【面包屑-Breadcrumbs】浮层报错
-   【自动按钮-AutoButton】修复下拉样式
-   【全局提示-Message】修复英文换行

## 🎉 para-ui/core@4.0.58 发布

🎁【Feature】

-   【面包屑-Breadcrumbs】修改页面自适应计算方式
-   【自动按钮-AutoButton】修复下拉禁用按钮点击还出现 popConfirm
-   【选择器-Selector】修复面包屑超出换行
-   【穿梭框-Transfer】修复下方按钮禁用判断条件，总数量显示

## 🎉 para-ui/core@4.0.57 发布

🎁【Feature】

-   【周期选择器-CycleSelector】新增禁用自定义重复选项 disabledCustom 参数

## 🎉 para-ui/core@4.0.56 发布

🎁【Feature】

-   【SplitButton-分体式按钮】支持自定义前置按钮
-   【FieldForm-表单】新增是否隐藏帮助信息、item 之间是否有间距参数；修复组件 size 参数覆盖问题
-   【AutoButton-自动按钮】调整外部尺寸发生变化，重新计算

## 🎉 para-ui/core@4.0.55 发布

🎁【Feature】

-   【AutoButton-超出自适应按钮】修改超出自适应按钮支持 PopConfirm
-   【Button-按钮】参数支持 disabledTooltip
-   【SplitButton-分体式按钮】option 支持气泡确认框

## 🎉 para-ui/core@4.0.54 发布

🎁【Feature】

-   【FieldForm-表单】新增表单组件

## 🎉 para-ui/core@4.0.53 发布

🔧【Bugfix】

-   【表格-Table】修改表格页面缩放抖动问题

## 🎉 para-ui/core@4.0.52 发布

🔧【Bugfix】

-   【组合选择器-ComboSelect】修复搜索框自动获取焦点的问题
-   【高亮提示-Prompt】按钮可隐藏
-   【空状态-Empty】修改文字样式
-   升级@paraview/lib 防止外部项目 axios 不同步

## 🎉 para-ui/core@4.0.51 发布

🔧【Bugfix】

-   【Dragger-拖拽】移除 console

## 🎉 para-ui/core@4.0.50 发布

🔧【Bugfix】

-   【表格-Table】表格修改尺寸变化方法，计算分页超出模式

## 🎉 para-ui/core@4.0.49 发布

🎁【Feature】

-   【Dragger-拖拽】支持 height

## 🎉 para-ui/core@4.0.48 发布

🔧【Bugfix】

-   【消息角标-Badge】消息角标新增 placement，支持 4 个角落定位

## 🎉 para-ui/core@4.0.47 发布

🔧【Bugfix】

-   【表格-Table】表格新增虚拟滚动

## 🎉 para-ui/core@4.0.46 发布

🎁【Feature】

-   【对齐容器-Align】新增组件-对齐容器

🔧【Bugfix】

-   【标签-Tag】新增 marginBottom,marginRight 参数，tag 默认没有，tagGroup 默认 8px
-   【帮助-Help】帮助组件设置 line-height 为 0，让容器与图标一样高度

## 🎉 para-ui/core@4.0.45 发布

🔧【Bugfix】

-   【分页-Pagination】重构复杂模式下，超出换行显示内容，逐个减少
-   【表格-Table】增加 resizePaginationLine 参数，重新计算分页换行不换行
-   【分栏收缩容器-CollapseLayout】onClickBtn 增加 duration 动画时间参数，新增 onDragEnd 拖拽结束事件

## 🎉 para-ui/core@4.0.44 发布

🎁【Feature】

-   【代码编辑器-CodeEditor】新增组件-代码编辑器

## 🎉 para-ui/core@4.0.43 发布

🔧【Bugfix】

-   【分页-Pagination】增加 pageMaxLimit 参数
-   【表格-Table】增加非首页空状态展示

## 🎉 para-ui/core@4.0.42 发布

🔧【Bugfix】

-   【对话框-Modal】修复同时存在 size 和 contentHeight 时，size 失效问题

🎁【Feature】

-   【结果-Result】新增组件-结果

## 🎉 para-ui/core@4.0.40 发布

🔧【Bugfix】

-   【级联选择-Cascader】修复异常数据导致页面报错问题

## 🎉 para-ui/core@4.0.39 发布

🔧【Bugfix】

-   【动态多值框-DynamicMultiBox】修复 keepLastItem 为 false,标题错位
-   【下拉框-Select】修复分组下拉框搜索数据丢失

## 🎉 para-ui/core@4.0.38 发布

🎁【Feature】

-   【changelog】样式调整

🔧【Bugfix】

-   【表格-Table】修复自定义 filter,多次渲染，导致自定义 filter 组件重复渲染

## 🎉 4.0.37 发布

🎁【Feature】

-   【上传-Upload】新增 defaultFile 参数支持
-   【changelog】新增 changelog 模块

## 版本: 4.0.36

    para-ui/core@4.0.36 发布
        【环境变量-Argv】新增环境变量组件

## 版本: 4.0.35

    para-ui/core@4.0.35 发布
        【锚点-Anchor】新增锚点组件
        【按钮组-ButtonGroup】新增竖向布局、新增图标文字按钮组
        【切换按钮-ToggleButton】新增图标切换按钮

## 版本: 4.0.34

    para-ui/core@4.0.34 发布
        【选择器-Selector】选择器新增错误状态

## 版本: 4.0.33

    para-ui/core@4.0.33 发布
        【表格-Table】新增拖拽排序表格
        【自动按钮-AutoButton】新增拖拽排序表格

## 版本: 4.0.32

    para-ui/core@4.0.32 发布
        【验证码-InputCode】新增验证码组件
        【排序容器-SortBox】修改排序事件

## 版本: 4.0.31

    para-ui/core@4.0.31 发布
        【滑块验证码-DragVerify】阻止移动端滑块触发屏幕滑动事件
        【上传-Upload】更换头像增加头像属性，可配置圆角、是否展示重置按钮、默认图片（地址、名称）、是否展示图片名称功能
        【范围输入框-RangeInput】新增组件范围输入框
        【排序容器-SortBox】新增排序组件
        【卡片-Card】新增卡片组件
        【自动按钮-AutoButton】新增自动按钮组件
        【消息角标-Badge】新增偏移量offset参数，sign传null为不显示角标

## 版本: 4.0.30

    para-ui/core@4.0.30 发布
        【范围输入框-RangeInput】新增组件范围输入框
        【穿梭框-Transfer】修复传入data数据不变时，穿梭框数据更新异常问题；支持禁用态
        【文档-codeBox】添加所有组件和icon默认依赖
        【开关-switch】过滤error
        【级联选择器】支持错误态

## 版本: 4.0.29

        【展示内容容器-ContentBox】新增展示内容容器-ContentBox

## 版本: 4.0.28

        【标题-Title】标题折叠内容新增Children渲染，新增默认是否展开参数，调整折叠样式

## 版本: 4.0.27

        【组合选择器-ComboSelect】新增自定义渲染label

## 版本: 4.0.26

        【周期选择器-CycleSelector】增加cRef参数，用来获取组件内部方法

## 版本: 4.0.25

        【超出省略-AutoTips】修复未超出，只多出的最后一行一个字符出现浮层
        【超出省略-AutoTips】更换Tooltip层级
        【周期选择器-CycleSelector】增加时间类型timeType参数
        【周期选择器-CycleSelector】增加提示文本自定义渲染tipRender参数
        【周期选择器-CycleSelector】增加显示弹窗showPopover参数

## 版本: 4.0.24

        【超出省略-AutoTips】修复多行超出省略，丢失只多出的最后一个字符
        【表单-Form】修复输入框输入丢失焦点问题
        【输入框-TextField】去除搜索空状态显示阴影

## 版本: 4.0.23

        【下拉框-Select】新增blurChangeValueBol,失去焦点改变值
        【空状态-Empty】去除R
        【查询-Querying】去除R
        【表格-Table】刷新增加清空选中操作
        【上传-Upload】上传组件UI优化和BUG修复
        【滑动输入条-Slider】文档DEMO优化；圆点上方数值调整为常显

## 版本: 4.0.22

        【Tree】修复从左侧移入树节点时，超出省略弹窗未展示
        【colors】添加色卡

## 版本: 4.0.21

        【React】升级React版本到17.0.2
        【GlobalContext】调整GlobalContext为引用本地

## 版本: 4.0.20

        【组合选择器-ComboSelect】选中项新增超出收起、表格固定分页样式
        【滑块验证码-DragVerify】适配移动端
        【表格操作按钮-OperateBtn】阻止事件冒泡
        【表格-Table】修复表格拖拽，过滤不显示列宽度叠加

## 版本: 4.0.19

    para-ui/core@4.0.19 发布
        【下拉框-Select】修改多选模式，布局方式，防止火狐浏览器宽度足够出现...

## 版本: 4.0.18

    para-ui/core@4.0.18 发布
        【对话框-Modal】去除 modal 的最大高度限制

## 版本: 4.0.17

    para-ui/core@4.0.17 发布
        【周期选择器-CycleSelector】去除截止时间清空

## 版本: 4.0.16

    para-ui/core@4.0.16 发布
        【级联下拉菜单-PopMenu】组件新增

## 版本: 4.0.15

    para-ui/core@4.0.15 发布
        【下拉框-Select】修复输入框长度占满整个空白区域，防止点击输入框后面空白区域，焦点消失

## 版本: 4.0.14

    para-ui/core@4.0.14 发布
        【组合选择器-ComboSelect】修复样式问题
        【周期选择器-CycleSelector】禁用时，隐藏更改按钮

## 版本: 4.0.13

    para-ui/core@4.0.13 发布
        【浮层-Popover】标题及内容区域间距改为20px

## 版本: 4.0.12

    para-ui/core@4.0.12 发布
        【标签页-Tabs】轨道式页签增加medium尺寸，高度为32px
        【周期选择器-CycleSelector】限定次数失焦校验小于0，设置为1
        【表格-Table】修改ok国际化文案

## 版本: 4.0.11

    para-ui/core@4.0.11 发布
        【描述文本+描述列表-Descriptions】增加右边距参数设置，设置行高保证文字对齐
        【下拉框-Select】修复下拉输入模式，点击input，内容被清空

## 版本: 4.0.10

    para-ui/core@4.0.10 发布
        【ParauiProvider】修复confirm国际化问题

## 版本: 4.0.9

    para-ui/core@4.0.9 发布
        【confirmLocale】支持国际化语言传入

## 版本: 4.0.8

    para-ui/core@4.0.8 发布
        【分体按钮-SplitButton】修复样式问题
        【组合选择器-ComboSelect】修复样式问题
        【菜单-Menu】增加菜单内容超出...
        【分页-Pagination】分页国际化文案修改
        【表格-Table】表格增加自定义浮层宽度设置

## 版本: 4.0.7

    para-ui/core@4.0.7 发布
        【周期选择器-CycleSelector】修复选择年，不显示年份，改变第几个星期算法
        【菜单-Menu】增加分享图标

## 版本: 4.0.6

    para-ui/core@4.0.6 发布
        【周期选择器-CycleSelector】修复弹窗取消，未重置。取消时分的禁用

## 版本: 4.0.5

    para-ui/core@4.0.5 发布
        【周期选择器-CycleSelector】修改初始化报错
        【树-tree】修改树样式问题

## 版本: 4.0.4

    para-ui/core@4.0.4 发布
        【国际化输入框-InputLang】支持输出输入为string | object, 是否带有i18n标识
        【DynamicMultibox】动态多值框中输入框支持联想下拉列表
        【周期选择器-CycleSelector】新增disabled，disabledDate，disabledTime，以及错误信息参数

## 版本: 4.0.3

    para-ui/core@4.0.3 发布
        【周期选择器-CycleSelector】新增周期选择器-CycleSelector

## 版本: 4.0.2

    para-ui/core@4.0.2 发布
        【表格-Table】修复表格name不传，出现浮层边框
        【高亮提示-Prompt】新增组件
        【标签-Tag】修复非图标tag与图标tag不对齐问题

## 版本: 4.0.1

    para-ui/core@4.0.1 发布
        【浮层-Popover,PopConfirm,Dropdown】修复浮层隐藏出现边框
        【搜索框-Search】修复搜索onClickRightIcon事件无效

## 版本: 4.0.0

    para-ui/core@4.0.0 发布
