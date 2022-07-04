const { merge } = require("webpack-merge");
const path = require('path');
const esmConfig = require("./webpack.esm.config");

const webpackUmdConfig = {
  output: {
    filename: `[name]/index.js`,
    path: path.resolve(__dirname, '../lib/esm/umd'), // 要输出多文件这里就要配置输出目录而不是当个文件
    library: {
        type: 'umd'
    },
    libraryTarget: 'umd',
    module: true,
    environment: {
      module: true,
      dynamicImport: true   // Note you need to enable `dynamicImport ` here
    },
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx|js|jsc)?$/,
        exclude: /node_modules/,
        loader: 'swc-loader',
        options: {
          sync: true,
          "minify": true,
          jsc: {
              parser: {
                  syntax: 'typescript',
                  tsx: true,
                  dynamicImport: true,
                  decorators: true,
                  declaration: true,
              },
              target: 'es5',
              keepClassNames: true,
              transform: {
                "legacyDecorator": true,
                "decoratorMetadata": true
              }
          },
          // module: {
          //   "type": "umd",
          // }
        }
      },
    ]
  }
}


module.exports = merge(esmConfig,webpackUmdConfig);
