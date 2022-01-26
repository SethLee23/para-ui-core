const fs = require('fs-extra');
const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const packagePath = path.join(__dirname, 'src');
const packageList = fs.readdirSync(packagePath);
const outPath = path.join(__dirname, 'temp');
let indexExport = '';
packageList.forEach(packageName => {
    const packageIndex = path.join(packagePath, packageName, 'index.tsx');
    const exists = fs.existsSync(packageIndex);
    if (!exists) return true;
    indexExport += `export * from './${packageName}';\n\n`;
});
fs.outputFile(path.join(packagePath, 'index.ts'), indexExport);
fs.removeSync(outPath);

module.exports = {
    mode: 'production',
    entry: './src/index.ts',
    output: {
        filename: `[name].js`,
        path: outPath,
        library: {
            type: 'umd',
            name: 'ParaUI'
        }
    },
    plugins: [
        new MiniCssExtractPlugin({
            filename: "[name].css"
        })
    ],
    module: {
        rules: [
            {
                test: /\.(ts|tsx)?$/,
                use: [
                    {
                        loader: 'ts-loader',
                        options: {
                            transpileOnly: true
                        }
                    }
                ],
                exclude: /node_modules/
            },
            {
                test: /\.(css|sass|scss)$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    'sass-loader'
                ]
            },
            {
                exclude: [/\.(js|mjs|jsx|ts|tsx|vue|sass|scss|css|html|json)$/],
                type: 'asset/resource'
            }
        ]
    },
    resolve: {
        extensions: ['.tsx', '.ts', '.js'],
        alias: {
            '@': path.join(__dirname, 'src')
        }
    },
    optimization: {
        minimize: true,
        minimizer: [
            new TerserPlugin({
                extractComments: false//不将注释提取到单独的文件中
            })
        ],
        splitChunks: {
            cacheGroups: {
                styles: {
                    name: "style",
                    type: "css/mini-extract",
                    chunks: "all",
                    enforce: true
                }
            }
        }
    }
};
