const path = require('path');
const fs = require('fs-extra');
let pkg = require('./package.json');

fs.writeFileSync(path.join(__dirname, 'dist/package.json'), JSON.stringify(pkg, null, 2));
