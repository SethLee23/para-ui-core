const fs = require('fs-extra');
const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');
const packagePath = path.join(__dirname, '../src');
const packageList = fs.readdirSync(packagePath);
let entryMap = {};
packageList.forEach(packageName => {
    const packageIndex = path.join(packagePath, packageName, 'index.tsx');
    const exists = fs.existsSync(packageIndex);
    if(!exists) return true;
    entryMap[`${packageName}`] = packageIndex;
});
module.exports = {
    mode: 'production',
    entry: entryMap,
    output: {
        filename: `[name].js`,
        path: path.join(__dirname, '../dist/umd'),
        library: {
            type: 'umd',
            name: 'ParaUI'
        },
        chunkFilename: 'chunk-[id].js'
    },
    externals: [
        'react',
        'react-dom',
        'moment',
        '@paraview/lib',
        '@para-sanck/core',
        '@para-ui/icons',
        /^@para-ui\/icons\/.*!/i,
        '@para-ui/core',
        /^@para-ui\/core\/.*!/i,
        /*'react-easy-crop',
        'react-slick',
        'react-color',
        'react-transition-group',
        'clsx',
        '@para-sanck/core',
        '@paraview/lib',
        /^@paraview\/lib\/.*!/i,
        '@para-ui/icons',
        /^@para-ui\/icons\/.*!/i,
        '@para-ui/core',
        /^@para-ui\/core\/.*!/i,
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
        'sortablejs'*/
    ],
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
            '@': path.join(__dirname, '../src')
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
