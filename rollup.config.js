// 引入插件
import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import typescript from 'rollup-plugin-typescript2'
import json from '@rollup/plugin-json'
import babel from '@rollup/plugin-babel'
import peerDepsExternal from 'rollup-plugin-peer-deps-external'
const fs = require('fs-extra');
import path from 'path'
const sass = require('node-sass');
// 用于生成类型声名文件
import dts from 'rollup-plugin-dts'

// 引入插件
import postcss from 'rollup-plugin-postcss'
// babel配置
const babelOptions = {
  presets: ["@babel/preset-env","@babel/preset-react"],
  extensions: ['.js', '.jsx', '.ts', '.tsx', '.scss'],
  exclude: 'node_modules/**',
  babelHelpers: 'runtime', // 可以使用babel-plugin-transform-runtime
  plugins: [
    '@babel/plugin-transform-runtime'
  ]
}

const packagePath = path.join(__dirname, './src');
const packageList = fs.readdirSync(packagePath);
// 生成index.ts导出
let indexExport = '', entryMap = {};
// 遍历模块列表，添加打包入口
packageList.forEach(packageName => {
    const packageIndex = path.join(packagePath, packageName, 'index.tsx');
    const exists = fs.existsSync(packageIndex);
    if (!exists) return true;
    entryMap[`${packageName}/index`] = packageIndex;
    indexExport += `export { default as ${packageName} } from './${packageName}';\n`;
    indexExport += `export * from './${packageName}';\n\n`;
});
fs.outputFile(path.join(packagePath, 'index.ts'), indexExport);

// 打包css
const cssOptions = Object.keys(entryMap).map((item) => {
  const cssPath = item.split('/')[0];
  return {
    input: './src/' + cssPath + '/index.tsx',
    output: {
      file: './garbage/' + cssPath + '/index.js',
      format: 'esm',
    },
    plugins: [
      postcss({
        extensions: ['.scss', '.css'],
        use: [
          ['sass', {
            javascriptEnabled: true
          }]
        ],
        // 样式输出到 createModuleConfig 创建的模块文件夹下
        extract: `lib/${cssPath}/style/index.css`
      }),
        peerDepsExternal(),
        // 可使用 `import {module} from './file'` 替换 `import {module} from './file/index.js`
        resolve(),
        // 支持commonjs，包括第三方引入使用到commonjs语法
        commonjs(),
        // typescript支持
        typescript(),
        // 支持读取json文件
        json(),
        // babel
        babel(babelOptions),
    ]
  }
})





// rollup配置
export default [
  {
    experimentalCodeSplitting: true,
    // 入口
    // input: ['./src/index.ts', ...entry],
    input: {
      index: './src/index.ts', ...entryMap
    },
    // 打包信息
    output: {
      // preserveModules: true,
      dir: './lib', 
      format: 'esm',
      chunkFileNames: '_verture/[name]-[hash].js',
    },
    // 插件配置
    plugins: [
      
      peerDepsExternal(),
        // 可使用 `import {module} from './file'` 替换 `import {module} from './file/index.js`
        resolve(),
        // 支持commonjs，包括第三方引入使用到commonjs语法
        commonjs(),
        // typescript支持
        typescript(),
        // 支持读取json文件
        json(),
        postcss({
          //   minimize: true,
            extract: false,
            extensions: ['.scss','.css'],
            use: [['sass',{
              javascriptEnabled: true,
            }]],
        }),
        // babel
        babel(babelOptions),
        // dts()

    ],
    external: [
      id => id.includes('@babel/runtime'),
      'react',
      'react-dom',
      'react-easy-crop',
      'react-slick',
      'react-color',
      'react-transition-group',
      'clsx',
      'moment',
      '@para-sanck/core',
      '@paraview/lib',
      /^@paraview\/lib\/.*/i,
      '@para-ui/icons',
      /^@para-ui\/icons\/.*/i,
      '@para-ui/core',
      /^@para-ui\/core\/.*/i,
      '@material-ui/core',
      /^@material-ui\/core\/.*/i,
      '@material-ui/lab',
      /^@material-ui\/lab\/.*/i,
      'rc-cropping',
      'rc-picker',
      'rc-upload',
      'rc-tree',
      'rc-slider',
      'rc-switch',
      'rc-pagination',
      'rc-cascader',
      'rc-drawer',
      'rc-notification',
      'rc-collapse',
      'rc-input-number',
      'rc-tabs'
    ],
},
  // ...cssOptions

    {
        input:  {
          index: './src/index.ts', ...entryMap
        },
        output: { dir: 'lib/', format: 'esm',chunkFileNames: '_verture/[name]-[hash].js',},
        plugins: [
          postcss(),
          dts()
        ]
    }
]