// 引入插件
import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import typescript from 'rollup-plugin-typescript2'
import json from '@rollup/plugin-json'
import babel from '@rollup/plugin-babel'
import peerDepsExternal from 'rollup-plugin-peer-deps-external'
import copy from 'rollup-plugin-copy'
const fs = require('fs-extra');
import path from 'path'
import tsconfig from './tsconfig.json';

// 引入插件
import postcss from 'rollup-plugin-postcss'
// babel配置
const babelOptions = {
    presets: ["@babel/preset-env", "@babel/preset-react"],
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
fs.outputFileSync(path.join(packagePath, 'index.ts'), indexExport);

tsconfig.compilerOptions.rootDir = "src";
tsconfig.include = ["src"];
delete tsconfig.compilerOptions.rootDirs;
fs.outputFileSync('tsconfig.json', JSON.stringify(tsconfig, null, 2));

// rollup配置
export default [
    {
        makeAbsoluteExternalsRelative: true,
        shimMissingExports: true,
        // 入口
        input: {
            index: './src/index.ts', ...entryMap
        },
        // 打包信息
        output: {
            // preserveModules: true,
            dir: './dist',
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
            typescript({
                useTsconfigDeclarationDir: true,
            }),
            // 支持读取json文件
            json(),
            postcss({
                //   minimize: true,
                extract: false,
                extensions: ['.scss', '.css'],
                use: [['sass', {
                    javascriptEnabled: true,
                }]],
            }),
            // babel
            babel(babelOptions),
            copy({
                targets: [
                    { src: 'package.json', dest: './dist' },
                    { src: 'README.md', dest: './dist' },
                    { src: 'src/Styles', dest: './dist' },
                ]
            })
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
            'rc-tabs',
            '@wangeditor/editor',
            '@wangeditor/editor-for-react'
        ],
    },
]
