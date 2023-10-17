
const fs = require("fs");
const path = require("path");
const prettier = require('prettier');

// 构建文件路径
const filePath = path.join(
  __dirname,
  "docs",
  "view",
  "datePicker",
  "codeString.tsx"
);

// 读取文件内容
fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error("读取文件错误:", err);
    return;
  }

  // 匹配所有导出常量的值
  const regex = /export const (\w+) = `([\s\S]+?)`(?:;)?/gm;
  const constants = {};
  let match;

  while ((match = regex.exec(data))) {
    const constantName = match[1];
    let constantValue = match[2];
    constants[constantName] = constantValue;
  }


  const updatedContent = Object.entries(constants)
    .map(([constantName, constantValue]) => {
      // const startRegex = /<([A-Za-z]\w*)[^>]*>/
      const startRegex = /<([A-Z]\w*)[^>]*>/
      const htmlStart = constantValue.match(startRegex)[0];
      constantValue = constantValue.replace(startRegex,`return(\n<>\n${htmlStart}`)
      constantValue = constantValue + '</>)'
      const formattedStr = prettier.format(constantValue, { parser: 'babel' });
      return `export const ${constantName} = \`${formattedStr}\``;
    })
    .join("\n");


  fs.writeFile(filePath, updatedContent, "utf8", (err) => {
    if (err) {
      console.error("写入文件错误:", err);
      return;
    }
    console.log("文件已更新");
  });
});
