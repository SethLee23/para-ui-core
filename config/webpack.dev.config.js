const fs = require('fs-extra');
const minimist = require('minimist');
const path = require('path');
const {merge} = require("webpack-merge");
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const baseConfig = require("./webpack.base.config.js");

const argv = minimist(process.argv.slice(2));
const isDevEnv = argv.mode === 'development';

const tsconfig = require("../tsconfig.json");
tsconfig.compilerOptions.rootDirs = [
    "./src",
    "./docs"
];
tsconfig.include = [
    "src",
    "docs"
];
delete tsconfig.compilerOptions.rootDir;
fs.outputFileSync('tsconfig.json', JSON.stringify(tsconfig, null, 2));

const webpackDevConfig = {
    mode: isDevEnv ? 'development' : 'production',
    devtool: isDevEnv ? 'eval-cheap-module-source-map' : false,
    entry: {
        index: path.resolve(__dirname, '../docs/index.tsx')
    },
    output: {
        path: path.join(__dirname, '../dist'),
        filename: 'js/[name].bundle.[contenthash].js',
        publicPath: isDevEnv ? '/' : './',
        assetModuleFilename: 'asset/[hash:5][ext][query]'

    },
    module: {
        rules: [
            {
                test: /\.(ts|tsx|js|jsc)?$/,
                exclude: /node_modules/,
                loader: 'swc-loader',
                options: {
                    sync: true,
                    // "minify": true,
                    jsc: {
                        parser: {
                            syntax: 'typescript',
                            tsx: true,
                            dynamicImport: true,
                            decorators: true,
                            declaration: true
                        },
                        target: 'es5',
                        keepClassNames: true,
                        transform: {
                            "legacyDecorator": true,
                            "decoratorMetadata": true,
                            react: {
                                development: isDevEnv,
                                refresh: isDevEnv
                            }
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
                    // {
                    //     loader: MiniCssExtractPlugin.loader
                    // },
                    'style-loader',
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
        new HtmlWebpackPlugin({template: path.resolve(__dirname, '../public/index.html')}),
        new CopyWebpackPlugin({
            patterns: [
                {
                    from: path.posix.join(path.resolve(__dirname, "../public").replace(/\\/g, "/")),
                    to: path.join(__dirname, '../dist'),
                    globOptions: {
                        ignore: [path.posix.join(path.resolve(__dirname, "../public/index.html").replace(/\\/g, "/"))]
                    }
                }
            ]
        })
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

module.exports = merge(baseConfig, webpackDevConfig);
