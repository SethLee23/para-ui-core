module.exports = {
  // 注册 stylelint 的 prettier 插件
  plugins: ['stylelint-prettier', 'stylelint-scss'],
  // 继承一系列规则集合
  extends: [
    // standard 规则集合
    'stylelint-config-standard',
    // standard 规则集合的 scss 版本
    'stylelint-config-standard-scss',
    // 样式属性顺序规则
    'stylelint-config-recess-order',
    // 接入 Prettier 规则
    'stylelint-config-prettier',
    'stylelint-prettier/recommended'
  ],
  // 配置 rules
  rules: {
    // 开启 Prettier 自动格式化功能
    'prettier/prettier': true,
    // 关闭禁用双//注释
    "scss/double-slash-comment-whitespace-inside": null,
    // 禁止覆盖高选择器之后出现低优先级选择器
    "no-descending-specificity": true,
    // 禁止空注释
    "scss/comment-no-empty": true,
    // 关闭禁止重复选择器
    "no-duplicate-selectors": true,
    // 关闭不允许确实通用字体在字体列表
    "font-family-no-missing-generic-family-keyword": null,
    // 关闭为类选择器指定匹配模式
    "selector-class-pattern": null,
    // 关闭$变量指定匹配模式
    "scss/dollar-variable-pattern": null,
    // 关闭空scss文件
    "no-empty-source": null,
    // 关闭mixin指定匹配模式
    "scss/at-mixin-pattern": null,
    // rgb颜色之前必须有逗号,否则node-sass会报错
    "color-function-notation": "legacy",
    // 单位默认用number，否则会把小数转为百分号
    "alpha-value-notation": "number",
    // 关闭禁止必须简写属性
    "declaration-block-no-redundant-longhand-properties": null,
    // 关闭为关键帧名称指定模式。
    "keyframes-name-pattern": null
  }
};
