module.exports = {
  env: {
      browser: true,
      es2021: true
  },
  root: true,
  extends: [
      'eslint:recommended',
      'plugin:react/recommended',
      'plugin:@typescript-eslint/recommended',
      'plugin:react/jsx-runtime', //支持 React 17 的新 JSX 转换运行时的插件
      'prettier', // 接入 prettier 的规则
      'plugin:prettier/recommended' // 使编辑器显示prettier错误提示
  ],
  overrides: [],
  parser: '@typescript-eslint/parser',
  parserOptions: {
      ecmaFeatures: {
          jsx: true
      },
      ecmaVersion: 'latest',
      sourceType: 'module'
  },
  plugins: [
      'react',
      '@typescript-eslint',
      "complexity",
      "file-progress",
      // 加入prettier 插件
      'prettier'
  ],
  rules: {
      'prettier/prettier': 'warn', //如果有 prettier 冲突报出警告,用于fix的时候修复prettier格式化代码
      'react/react-in-jsx-scope': 0,
      '@typescript-eslint/no-explicit-any': 1, // 禁用any
      'file-progress/activate':1, //进度条
      '@typescript-eslint/no-inferrable-types': 0, // 关闭强制不写类型
      'no-extra-boolean-cast':0, // 关闭禁止不必要的布尔转换
      'no-new': 1, // 禁止无意义的构造函数
      "prefer-spread": 0, // 关闭不必要的 .call() 和 .apply()
      "@typescript-eslint/no-non-null-asserted-optional-chain":0, // 关闭禁止在可选链上使用非空断言
      'react/jsx-key': 1, // 强制声明 key
      'react/no-children-prop':0, //可以直接使用props.children
      'new-cap': 0, // 要求构造函数首字母大写,且要用new
      '@typescript-eslint/no-unused-vars': [1, { varsIgnorePattern: 'React',args:'none' }], // 声明了变量不用的检测
      'no-return-assign': 1, // 禁止返回值赋值
      'no-unused-expressions': 0, // 禁止无用表达式，开启的话onfunction && onfunction(data)这种会报错
      '@typescript-eslint/no-empty-function': 1, // 不允许空函数
      'prefer-template': 1, // 建议使用模板而非字符串拼接
      '@typescript-eslint/ban-types': 0, // 特定的类型禁用（例如Function等类型允许使用）
      '@typescript-eslint/no-empty-interface': 1, // 特定的类型禁用（例如Function等类型允许使用）
      'no-useless-escape': 1, // 禁止不必要的转义
      "camelcase": 1, // 变量名需驼峰
      "complexity": [
          "warn",
          {
            "max": 15
          }
      ],
      'no-empty': 1, // 禁止禁止空块语句
      '@typescript-eslint/ban-ts-comment': 0, // 关闭禁止使用@ts-ignore
      '@typescript-eslint/no-non-null-assertion': 0, // 关闭禁止非空断言
      'react/no-unknown-property': 0, // 关闭禁止使用未知的DOM属性
      'no-prototype-builtins': 0, // 关闭禁止直接使用 Object.prototypes 的内置属性
      'no-case-declarations': 0, // 关闭禁止在 case 或 default 子句中出现词法声明
      'prefer-const': 1, // 建议使用const
      "eqeqeq": 1, // 要求使用 === 和 !==
      'react/prop-types': 0, // 关闭防止在React组件定义中丢失props验证
      'no-unsafe-optional-chaining': 1, // 禁止在上下文中使用未定义的可选（？）
      'no-async-promise-executor': 0, // 关闭不允许将一个异步函数作为Promise执行器使用
      '@typescript-eslint/no-this-alias': 0, // 关闭禁止使用别名this
      '@typescript-eslint/explicit-module-boundary-types': 0, // 关闭函数必须返回类型
      'no-undef': 1, // 关闭函数必须返回类型
      'no-nested-ternary': 0, // 禁止嵌套三元表达式
      'no-constant-condition': 1, // 判断条件校验
      'no-useless-catch': 1, // 禁止不必要的catch语句
      'react/display-name': 1, // 关闭react禁止无意义的组件名称定义
      'no-multiple-empty-lines': [
          1,
          {
              max: 2
          }
      ], // 空行最多不能超过2行,
      'space-before-function-paren': [1, { anonymous: 'always', named: 'never', asyncArrow: 'always' }], // 函数定义时括号前的空格
  },
  settings: {
      // 指定版本
      react: {
          version: 'detect' // 自动检测版本
      }
  },
  globals: {
      // 允许全局 NodeJS 和 NodeListOf变量
      NodeJS: 'writable',
      NodeListOf: 'writable'
  }
};
