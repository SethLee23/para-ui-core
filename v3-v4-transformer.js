const fs = require('fs');
const path = require('path');
const {exec} = require('child_process');
const themePath = '@para-ui/core/Styles/theme.scss'


// Specify the project directory
const projectDir = './src';
// 命令下载最新的 @para-ui/core
// 命令 下载最新的 @para-ui/icons
const cmd = `npm i @para-ui/core@latest @para-ui/icons@latest`;
exec(cmd, (err, stdout, stderr) => {
    if (err) {
        // handle error
        console.log('install failed', err, stderr)
        return
    }

    // clone succeeded
    console.log('install succeeded')
    console.log('stdout', stdout)

    // Get all .scss files recursively
    const scssFiles = getScssFiles(projectDir);
    console.log('开始转换v3颜色变量--->v4颜色变量...')
    replaceVariables(scssFiles)
    console.log('颜色变量转换结束...')

    console.log('开始转换v3 rgb/rgba/hex颜色--->v4颜色变量')
    replaceColors(scssFiles)
    console.log('rgb/rgba/hex颜色转换结束...')

    console.log('开始替换v3 class => v4 class')
    replaceClass(scssFiles)
    console.log('class替换结束...')

});

// Helper function to get .scss files
function getScssFiles(dir) {
    let files = [];

    const items = fs.readdirSync(dir);
    for (let item of items) {
        const itemPath = path.join(dir, item);
        if (fs.statSync(itemPath).isDirectory()) {
            files = files.concat(getScssFiles(itemPath));
        } else if (item.endsWith('.scss')) {
            files.push(itemPath);
        }
    }

    return files;
}

// Replace variables in each file
function replaceVariables(scssFiles){
    scssFiles.forEach(file => {
        let content = fs.readFileSync(file, 'utf8');
        if(content.indexOf(themePath) === -1) return;
        content = content.replace(/\$A1/g, '$NA1');

        content = content.replace(/\$A2/g, '$NB2');

// $A3 去掉

        content = content.replace(/\$A4/g, '$NA2');

        content = content.replace(/\$A5/g, '$NP1');


        content = content.replace(/\$B1/g, '$NC1');

        content = content.replace(/\$B2/g, '$NPT8');

// $B3 去掉

        content = content.replace(/\$B4/g, '$NPT2');

        content = content.replace(/\$B5/g, '$NPT05');

        content = content.replace(/\$B6/g, '$NA1');

        content = content.replace(/\$B7/g, '$NA2');

        content = content.replace(/\$B8/g, '$NA3');

        content = content.replace(/\$B9/g, '$NA3');

        content = content.replace(/\$B10/g, '$NA4');

        content = content.replace(/\$B11/g, '$NPT05');

        content = content.replace(/\$B12/g, '$NFT05');

        content = content.replace(/\$B13/g, '$NGT05');

        content = content.replace(/\$B14/g, '$NET05');


        content = content.replace(/\$C1/g, '$NG1');

        content = content.replace(/\$C2/g, '$NGT05');

        content = content.replace(/\$C3/g, '$NE1');

        content = content.replace(/\$C4/g, '$NET05');

        content = content.replace(/\$C5/g, '$NF1');

        content = content.replace(/\$C6/g, '$NFT05');

// $C7 去掉


        content = content.replace(/\$D1/g, '$NT1');

        content = content.replace(/\$D2/g, '$NT2');

        content = content.replace(/\$D3/g, '$NT3');


        content = content.replace(/\$Z1/g, '$NA3');

        content = content.replace(/\$Z2/g, '$NPT2');

        content = content.replace(/\$Z3/g, '$NPT2');

        content = content.replace(/\$Z4/g, '$NA3');

        content = content.replace(/\$Z5/g, '$NPT05');

        content = content.replace(/\$Z6/g, '$NGT05');

        content = content.replace(/\$Z7/g, '$NET05');

        content = content.replace(/\$Z8/g, '$NFT05');

        content = content.replace(/\$Z9/g, '$NA2');

        content = content.replace(/\$Z10/g, '$NT2');

        content = content.replace(/\$Z11/g, '$NA3');
        fs.writeFileSync(file, content);
    });
}

// 替换 rgb 或 rgba
function rgb2rgba (content) {
    return  content.replace(/rgb\(\s*(\d{1,3}\s*),(\s*\d{1,3}\s*),(\s*\d{1,3}\s*)\)/gi, 'rgba($1, $2, $3, 1)');
}

// Hex to rgba
function hex2rgba(content){
    return content.replace(/#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/gi, 'rgba($1, $2, $3, 1)');
}

//  替换颜色
function replaceColors(scssFiles){
    scssFiles.forEach(file => {
        let content = fs.readFileSync(file, 'utf8');
        // 添加主题引用
        if(content.indexOf(themePath) === -1) {
            content = `@import '~${themePath}';\n${content}`
        }
        // 将 hex 及 rgb 转换为 rgba
        content = hex2rgba(content);
        content = rgb2rgba(content);

        content = content.replace(/rgba\(\s*28\s*,\s*41\s*,\s*60\s*,\s*1\s*\)/g, '$NA1');

        content = content.replace(/rgba\(\s*34\s*,\s*62\s*,\s*103\s*,\s*1\s*\)/g, '$NB2');

// 去掉 rgba(241, 241, 244, 1)

        content = content.replace(/rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*0\.6\s*\)/g, '$NA2');

        content = content.replace(/rgba\(\s*54\s*,\s*102\s*,\s*214\s*,\s*1\s*\)/g, '$NP1');

        content = content.replace(/rgba\(\s*61\s*,\s*102\s*,\s*248\s*,\s*1\s*\)/g, '$NP1');

        content = content.replace(/rgba\(\s*54\s*,\s*102\s*,\s*214\s*,\s*0\.8\s*\)/g, '$NPT8');

// 去掉 rgba(54, 102, 214, 0.4)

        content = content.replace(/rgba\(\s*54\s*,\s*102\s*,\s*214\s*,\s*0\.2\s*\)/g, '$NPT2');

        content = content.replace(/rgba\(\s*54\s*,\s*102\s*,\s*214\s*,\s*0\.05\s*\)/g, '$NPT05');

        content = content.replace(/rgba\(\s*171\s*,\s*176\s*,\s*185\s*,\s*0\.4\s*\)/g, '$NA1');

        content = content.replace(/rgba\(\s*171\s*,\s*176\s*,\s*185\s*,\s*0\.2\s*\)/g, '$NA2');

        content = content.replace(/rgba\(\s*171\s*,\s*176\s*,\s*185\s*,\s*0\.12\s*\)/g, '$NA3');

        content = content.replace(/rgba\(\s*248\s*,\s*249\s*,\s*251\s*,\s*0\.8\s*\)/g, '$NA3');

        content = content.replace(/rgba\(\s*255\s*,\s*255\s*,\s*255\s*,\s*1\s*\)/g, '$NA4');

        content = content.replace(/rgba\(\s*243\s*,\s*246\s*,\s*252\s*,\s*1\s*\)/g, '$NPT05');

        content = content.replace(/rgba\(\s*254\s*,\s*249\s*,\s*245\s*,\s*1\s*\)/g, '$NFT05');

        content = content.replace(/rgba\(\s*253\s*,\s*246\s*,\s*245\s*,\s*1\s*\)/g, '$NGT05');

        content = content.replace(/rgba\(\s*245\s*,\s*251\s*,\s*242\s*,\s*1\s*\)/g, '$NET05');


        content = content.replace(/rgba\(\s*235\s*,\s*96\s*,\s*84\s*,\s*1\s*\)/g, '$NG1');

        content = content.replace(/rgba\(\s*235\s*,\s*96\s*,\s*84\s*,\s*0\.05\s*\)/g, '$NGT05');

        content = content.replace(/rgba\(\s*83\s*,\s*195\s*,\s*27\s*,\s*1\s*\)/g, '$NE1');

        content = content.replace(/rgba\(\s*83\s*,\s*195\s*,\s*27\s*,\s*0\.05\s*\)/g, '$NET05');

        content = content.replace(/rgba\(\s*255\s*,\s*161\s*,\s*80\s*,\s*1\s*\)/g, '$NF1');

        content = content.replace(/rgba\(\s*255\s*,\s*161\s*,\s*80\s*,\s*0\.05\s*\)/g, '$NFT05');


        content = content.replace(/rgba\(\s*46\s*,\s*55\s*,\s*67\s*,\s*1\s*\)/g, '$NT1');

        content = content.replace(/rgba\(\s*46\s*,\s*55\s*,\s*67\s*,\s*0\.7\s*\)/g, '$NT2');

        content = content.replace(/rgba\(\s*46\s*,\s*55\s*,\s*67\s*,\s*0\.4\s*\)/g, '$NT3');


        content = content.replace(/rgba\(\s*248\s*,\s*249\s*,\s*251\s*,\s*1\s*\)/g, '$NA3');

        content = content.replace(/rgba\(\s*237\s*,\s*241\s*,\s*249\s*,\s*1\s*\)/g, '$NPT2');

        content = content.replace(/rgba\(\s*227\s*,\s*234\s*,\s*247\s*,\s*1\s*\)/g, '$NPT2');

        content = content.replace(/rgba\(\s*245\s*,\s*246\s*,\s*247\s*,\s*1\s*\)/g, '$NA3');

        content = content.replace(/rgba\(\s*243\s*,\s*246\s*,\s*252\s*,\s*1\s*\)/g, '$NPT05');

        content = content.replace(/rgba\(\s*253\s*,\s*246\s*,\s*245\s*,\s*1\s*\)/g, '$NGT05');

        content = content.replace(/rgba\(\s*245\s*,\s*251\s*,\s*242\s*,\s*1\s*\)/g, '$NET05');

        content = content.replace(/rgba\(\s*254\s*,\s*249\s*,\s*245\s*,\s*1\s*\)/g, '$NFT05');

        content = content.replace(/rgba\(\s*236\s*,\s*238\s*,\s*240\s*,\s*1\s*\)/g, '$NA2');

        content = content.replace(/rgba\(\s*79\s*,\s*89\s*,\s*105\s*,\s*1\s*\)/g, '$NT2');

        content = content.replace(/rgba\(\s*249\s*,\s*250\s*,\s*251\s*,\s*1\s*\)/g, '$NA3');
        fs.writeFileSync(file, content);
    });
}
// 替换 class
function replaceClass(scssFiles) {
// paraui-v3 -> paraui-v4
    scssFiles.forEach(file => {
        let content = fs.readFileSync(file, 'utf8');
        content = content.replace(/paraui-v3/g, 'paraui-v4');
        fs.writeFileSync(file, content);
    })
}

