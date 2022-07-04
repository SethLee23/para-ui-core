// const minimist = require('minimist');
const path = require('path');
// const fs = require('fs-extra');
const TerserPlugin = require('terser-webpack-plugin');
// const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
// const webpack = require('webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const baseConfig = {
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
                            declaration: true
                        },
                        target: 'es2016',
                        keepClassNames: true,
                        transform: {
                            "legacyDecorator": true,
                            "decoratorMetadata": true
                            // react: {
                            // development: true,
                            // refresh: true
                            // }
                        }
                    },
                    module: {
                        "type": "es6"
                    }
                }
            },
            {
                test: /\.(css|sass|scss)$/,
                use: [
                    {
                        loader: MiniCssExtractPlugin.loader
                    },
                    // {
                    //     loader: 'style-loader',
                    //     options: {
                    //         insert: 'body'
                    //     }
                    // },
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
    plugins: [
        new MiniCssExtractPlugin(
            {
                filename: '[name]/style/index.css'
                // chunkFilename: '[id].css',
            }
        )
        // new HtmlWebpackPlugin({template: path.resolve(__dirname, 'public/index.html')}),
        // new webpack.HotModuleReplacementPlugin(),
        // new ReactRefreshWebpackPlugin(),
    ],
    resolve: {
        extensions: ['.tsx', '.ts', '.js'],
        alias: {
            'src': path.join(__dirname, '../src')
        }
    },
    optimization: {
        // splitChunks: {
        //   chunks: 'all'
        // },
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
    experiments: {
        outputModule: true
    }
};
module.exports = baseConfig;

