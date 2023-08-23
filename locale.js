// 遍历components目录
const fs = require('fs-extra');
const path = require('path');
const ts = require('typescript');

const componentsDir = path.resolve(__dirname, 'src');
const localeMap = {};

function extractKeysFromNode(node, keys = {}) {
    if (ts.isObjectLiteralExpression(node)) {
        node.properties.forEach((prop) => {
            if (ts.isPropertyAssignment(prop)) {
                const keyName = prop.name.getText().replace(/['"]/g, ''); // 去掉键名周围的引号
                const initializer = prop.initializer;
                if (ts.isObjectLiteralExpression(initializer)) {
                    // 如果值是一个对象，递归地处理
                    keys[keyName] = {};
                    extractKeysFromNode(initializer, keys[keyName]);
                } else {
                    // 否则获取值的文本表示
                    keys[keyName] = initializer.getText().replace(/['"]/g, '');
                }
            }
        });
    }
    ts.forEachChild(node, (child) => extractKeysFromNode(child, keys));
}

function main(){
    // 转换为标准化 map
    const i18nStandardMap = {
        'zh': 'zh-CN',
        'en': 'en-US',
        'zh_CN': 'zh-CN',
        'en_US': 'en-US',
    };
    // 遍历components下面的组件
    fs.readdirSync(componentsDir).forEach(comp => {
        const compPath = path.resolve(componentsDir, comp);
        if (fs.statSync(compPath).isDirectory()) {
            // 找到lang目录
            const langDir = path.resolve(compPath, 'lang');
            if (fs.existsSync(langDir)) {
                // 遍历语言文件
                fs.readdirSync(langDir).forEach(file => {
                    // 检查 file 文件名不为 index.ts
                    if (file === 'index.ts') return;
                    const localeName = file.split('.')[0];
                    const locale = i18nStandardMap[localeName] || localeName;

                    if (!localeMap[locale]) {
                        localeMap[locale] = {};
                    }
                    if(!localeMap[locale][comp]) {
                        localeMap[locale][comp] = {};
                    }
                    const content = fs.readFileSync(path.resolve(langDir, file), 'utf-8');
                    const sourceFile = ts.createSourceFile(path.resolve(langDir, file), content, ts.ScriptTarget.Latest, true);
                    extractKeysFromNode(sourceFile, localeMap[locale][comp]);
                });
            }
        }
    });

    // 写入语言包文件
    Object.keys(localeMap).forEach(locale => {
        writeLocaleFile(localeMap, locale);
        writeEntryFile(localeMap);
    })
}

main()

// 写入入口文件
function writeEntryFile(localeMap) {
    const localeDir = path.resolve(__dirname, `src/locale`);
    const localeJoin = (locale) => locale.replace(/-/g, '');
    if (!fs.existsSync(localeDir)) {
        fs.mkdirSync(localeDir);
    }
    const entryFile = path.resolve(localeDir, `index.tsx`);
    let entryContent = '';
    Object.keys(localeMap).forEach(locale => {
        entryContent += `import ${localeJoin(locale)} from "./${locale}";\n`;
    });
    entryContent += `\nexport default {\n`;
    Object.keys(localeMap).forEach(locale => {
        entryContent += `    ${localeJoin(locale)},\n`;
    });
    entryContent += `};`;
    fs.writeFileSync(entryFile, entryContent);
}

// 写入语言包文件
function writeLocaleFile(messages, locale) {
    const localeDir = path.resolve(__dirname, `src/locale`);
    if (!fs.existsSync(localeDir)) {
        fs.mkdirSync(localeDir);
    }
    // 将文件写入locale目录，文件名为 `${locale}.ts`
    const localeFile = path.resolve(localeDir, `${locale}.ts`);
    let localeContent = `export default ${JSON.stringify(messages[locale], null, 2)};`;
    fs.writeFileSync(localeFile, localeContent);
}
