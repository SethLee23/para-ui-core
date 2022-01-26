const fs = require('fs-extra');
const path = require('path');
const tsconfig = require('../tsconfig.json');
let stylePath = path.resolve(__dirname, '../temp/style.css');
let isExist = fs.existsSync(stylePath);
if (isExist) {
    fs.copySync(stylePath, path.join(__dirname, '../', tsconfig.compilerOptions.outDir, 'style.css'));
    fs.removeSync(path.join(__dirname, '../temp'));
}
