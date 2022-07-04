const path = require('path');
const { merge } = require("webpack-merge");
const HtmlWebpackPlugin = require('html-webpack-plugin');

const baseConfig = require("./webpack.base.config.js");

const webpackDevConfig = {
  mode: 'development',
  devtool: 'eval-cheap-module-source-map',
  entry: {
    index: path.resolve(__dirname,'../docs/index.tsx')
  },
  output: {
    path: path.join(__dirname, 'dist'),
    filename: 'js/[name].bundle.[contenthash].js',
    publicPath: '/',
    assetModuleFilename: 'asset/[hash:5][ext][query]'
    
  },
  plugins: [
    new HtmlWebpackPlugin({template: path.resolve(__dirname, '../public/index.html')}),
  ],
  devServer: {
    client: {
      overlay: {
        errors: true,
        warnings: false,
      },
      progress: true,
    },
    // compress: true, // giz压缩
    historyApiFallback: true,
    hot: true,
    open: true,
  },
}

module.exports = merge(baseConfig,webpackDevConfig);