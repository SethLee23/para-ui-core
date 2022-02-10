const fs = require('fs-extra');
const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');
const packagePath = path.join(__dirname, 'src');
const packageList = fs.readdirSync(packagePath);
const tsconfig = require('./tsconfig.json');
const outPath = path.join(__dirname, tsconfig.compilerOptions.outDir, '/cdn');
let entryMap = {};
packageList.forEach(packageName => {
    const packageIndex = path.join(packagePath, packageName, 'index.tsx');
    const exists = fs.existsSync(packageIndex);
    if (!exists) return true;
    entryMap[`${packageName}/index`] = packageIndex;
});

module.exports = {
    mode: 'production',
    entry: entryMap,
    output: {
        filename: `[name].js`,
        path: outPath,
        library: {
            type: 'umd',
            name: 'ParaUI'
        },
        chunkFilename: 'chunk-[id].js'
    },
    externals: {
        'react': 'react',
        'react-dom': 'react-dom',
        '@para-ui/core/GlobalContext': '@para-ui/core/GlobalContext',
        '@para-ui/icons': '@para-ui/icons',
        'moment': 'moment',
        '@paraview/lib': '@paraview/lib',
        '@paraview/lib/http': '@paraview/lib',
        '@paraview/lib/esso': '@paraview/lib',
        '@paraview/lib/ui': '@paraview/lib',
        '@paraview/lib/utils': '@paraview/lib'
    },
    module: {
        rules: [
            {
                test: /\.(ts|tsx)?$/,
                use: {
                    loader: 'swc-loader'
                },
                exclude: /node_modules/
            },
            {
                test: /\.(sass|scss)$/,
                use: [
                    'style-loader',
                    'css-loader',
                    'sass-loader'
                ]
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader']
            },
            {
                test: /\.(jpg|png|gif)$/,
                loader: 'url-loader'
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
                extractComments: false
            })
        ]
    }
};
