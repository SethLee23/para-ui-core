const { merge } = require("webpack-merge");
const path = require('path');
const fs = require('fs-extra');
const baseConfig = require("./webpack.base.config");
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

const packagePath = path.join(__dirname, '../src');
const packageList = fs.readdirSync(packagePath);
// 生成index.ts导出
let indexExport = '', entryMap = {};
// 遍历模块列表，添加打包入口
packageList.forEach(packageName => {
    const packageIndex = path.join(packagePath, packageName, 'index.tsx');
    const exists = fs.existsSync(packageIndex);
    if (!exists) return true;
    entryMap[`${packageName}`] = packageIndex;
    indexExport += `export { default as ${packageName} } from './${packageName}';\n`;
    indexExport += `export * from './${packageName}';\n\n`;
});
fs.outputFile(path.join(packagePath, 'index.ts'), indexExport);


const webpackProdConfig = {
  mode: 'production',
  devtool: false,
  // target: ['es2015','web'],
  entry:
  {
    index: path.join(__dirname, '../src/index.ts'),
  },
  // {
  //   Button: path.resolve(__dirname, '../src/AutoBox/index.tsx'),
  // },
  // entryMap,
  output: {
    filename: `[name]/index.js`,
    path: path.resolve(__dirname, '../lib/esm'), // 要输出多文件这里就要配置输出目录而不是当个文件
    clean: true,
    // library: {
    //     type: 'module'
    // },
    libraryTarget: 'module',
    module: true,
    environment: {
      module: true,
      dynamicImport: true   // Note you need to enable `dynamicImport ` here
    },
  },
  module: {
    rules: [
        {
            test: /\.tsx?$/,
            exclude: /node_modules/,
            loader: 'ts-loader',
            options: {
              transpileOnly: true,
              compilerOptions: {
                module: 'esnext',
                target: 'es6',
              },
            }
            // options: {
            //     sync: true,
            //     // "minify": true,
            //     jsc: {
            //         parser: {
            //             syntax: 'typescript',
            //             tsx: true,
            //             // dynamicImport: true,
            //             // decorators: true,
            //             // declaration: true
            //         },
            //         target: 'es2015',
            //         keepClassNames: true,
            //         transform: {
            //             "legacyDecorator": true,
            //             "decoratorMetadata": true
            //             // react: {
            //             // development: true,
            //             // refresh: true
            //             // }
            //         }
            //     },
            //     // module: {
            //     //     "type": "es6"
            //     // }
            // }
        },
        {
            test: /\.(css|sass|scss)$/,
            use: [
                {
                    loader: MiniCssExtractPlugin.loader
                },
                'css-loader',
                'sass-loader'
            ]
        },
        {
            test: /\.(png|jpe?g|gif|svg)(\?.*)?$/,
            type: 'asset/resource'
        }
    ]
},
  externals: [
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
    'sortablejs'
  ],
  // optimization: {
  //   // minimize: true,
  //   // minimizer: [
  //   //   // new CssMinimi
  //   // ]
  // }
  stats: {
    errorDetails: true
  }
}


module.exports = merge(baseConfig,webpackProdConfig);
