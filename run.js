/* v 0.0.2 */
const {
    dev,
    version,
    name
} = require("./package");
const fs = require("fs");
const env = process.argv[2] || ""; // dev 调试模式
const indexPath = "./docs/index.tsx";
const data = fs.readFileSync(indexPath);

const index = data.toString().replace(/(\/\* @dynamic (.*?) \*\/\n*\n*\r*\s*\t*)(.*?)(\n*\n*\r*\s*\t*\/\* @dynamic end \*\/)/gi, (a, s1, s2, s3, s4) => {
    let code = "";
    switch (s2) {
        case "debug":
            code = env === "dev" ? `import Debugger from '@paraview/lib/debugger';import {Context} from '@paraview/lib';` : `import {Context} from '@paraview/lib';`;
            break;
        case "Debugger":
            code = env === "dev" ? `await Debugger.init(debug);` : `await Context.load(${env === "dev-cbu" ? "\"" + dev.context + "\"" : ""});`;
            break;
        case "init":
            code = env === "dev" ? `init(${JSON.stringify(dev.debug || [])})` : "init();";
            break;
        case "version":
            code = `window.ParaWeb = {name:'${name}',version: '${version}', env: '${env || ""}', buildTime: '${new Date().toLocaleString()}'}`;
            break;
    }
    return `${s1}${code}${s4}`;
});
try {
    fs.writeFileSync(indexPath, index);
} catch (err) {
    console.log(err);
}
console.log("React Cli Running...");
