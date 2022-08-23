// const minimist = require('minimist');
const path = require('path');
// const fs = require('fs-extra');
const TerserPlugin = require('terser-webpack-plugin');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
// const webpack = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const baseConfig = {
    plugins: [
        // new MiniCssExtractPlugin(
        //     {
        //         filename: '[name]/style/index.css',
        //         // chunkFilename: '[id].css',
        //         ignoreOrder: true
        //     }
        // ),
        // new HtmlWebpackPlugin({template: path.resolve(__dirname, 'public/index.html')}),
        // new webpack.HotModuleReplacementPlugin(),
        new ReactRefreshWebpackPlugin(),
    ],
    resolve: {
        extensions: ['.tsx', '.ts', '.js'],
        alias: {
            'src': path.join(__dirname, '../src'),
        }
    },
    optimization: {
        splitChunks: {
            chunks: 'async',
        },
        minimize: false,
        minimizer: [
            new TerserPlugin(
                {
                    extractComments: false//不将注释提取到单独的文件中
                }
            )
        ]
        // usedExports: true,
    },
    /*experiments: {
        outputModule: true
    }*/
};
module.exports = baseConfig;

