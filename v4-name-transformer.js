const fs = require('fs');
const path = require('path');

// Specify the project directory
const projectDir = './docs';

// Get all .scss files recursively
const scssFiles = getScssFiles(projectDir);

// Replace variables in each file
scssFiles.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/\$P1/g, '$NP1');
    content = content.replace(/\$PT8/g, '$NPT8');
    content = content.replace(/\$PT2/g, '$NPT2');
    content = content.replace(/\$PT05/g, '$NPT05');
    content = content.replace(/\$P2/g, '$NP2');
    content = content.replace(/\$T1/g, '$NT1');
    content = content.replace(/\$T2/g, '$NT2');
    content = content.replace(/\$T3/g, '$NT3');
    content = content.replace(/\$A1/g, '$NA1');
    content = content.replace(/\$A2/g, '$NA2');
    content = content.replace(/\$A3/g, '$NA3');
    content = content.replace(/\$A4/g, '$NA4');
    content = content.replace(/\$A5/g, '$NA5');
    content = content.replace(/\$A6/g, '$NA6');
    content = content.replace(/\$B1/g, '$NB1');
    content = content.replace(/\$B2/g, '$NB2');
    content = content.replace(/\$C1/g, '$NC1');
    content = content.replace(/\$D1/g, '$ND1');
    content = content.replace(/\$D2/g, '$ND2');
    content = content.replace(/\$D3/g, '$ND3');
    content = content.replace(/\$E1/g, '$NE1');
    content = content.replace(/\$E2/g, '$NE2');
    content = content.replace(/\$ET05/g, '$NET05');
    content = content.replace(/\$F1/g, '$NF1');
    content = content.replace(/\$F2/g, '$NF2');
    content = content.replace(/\$FT05/g, '$NFT05');
    content = content.replace(/\$G1/g, '$NG1');
    content = content.replace(/\$G2/g, '$NG2');
    content = content.replace(/\$GT8/g, '$NGT8');
    content = content.replace(/\$GT05/g, '$NGT05');
    content = content.replace(/\$J1/g, '$NJ1');
    content = content.replace(/\$K1/g, '$NK1');
    content = content.replace(/\$J2/g, '$NJ2');
    content = content.replace(/\$K2/g, '$NK2');
    content = content.replace(/\$J3/g, '$NJ3');
    content = content.replace(/\$K3/g, '$NK3');
    content = content.replace(/\$J4/g, '$NJ4');
    content = content.replace(/\$K4/g, '$NK4');
    content = content.replace(/\$J5/g, '$NJ5');
    content = content.replace(/\$K5/g, '$NK5');
    content = content.replace(/\$J6/g, '$NJ6');
    content = content.replace(/\$K6/g, '$NK6');
    content = content.replace(/\$J7/g, '$NJ7');
    content = content.replace(/\$K7/g, '$NK7');
    content = content.replace(/\$J8/g, '$NJ8');
    content = content.replace(/\$K8/g, '$NK8');
    content = content.replace(/\$L1/g, '$NL1');
    content = content.replace(/\$M1/g, '$NM1');
    content = content.replace(/\$L2/g, '$NL2');
    content = content.replace(/\$M2/g, '$NM2');
    content = content.replace(/\$L3/g, '$NL3');
    content = content.replace(/\$M3/g, '$NM3');
    content = content.replace(/\$L4/g, '$NL4');
    content = content.replace(/\$M4/g, '$NM4');
    content = content.replace(/\$L5/g, '$NL5');
    content = content.replace(/\$M5/g, '$NM5');
    content = content.replace(/\$L6/g, '$NL6');
    content = content.replace(/\$M6/g, '$NM6');
    content = content.replace(/\$L7/g, '$NL7');
    content = content.replace(/\$M7/g, '$NM7');
    fs.writeFileSync(file, content);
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
