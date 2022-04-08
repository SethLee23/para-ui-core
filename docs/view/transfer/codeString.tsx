/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicTransfer = `
import Transfer from '@para-ui/core/Transfer';
const mockData: object[] = [];
for (let i = 0; i < 4; i++) {
    mockData.push({
        key: i.toString(),
        name: \`content\${i + 1}\`,
        description: \`description of content\${i + 1}\`,
        checked: false
    });
}

<Transfer
data={mockData}
onChange={(val) => {
    console.log(val)
}} />
`;

export const valueTransfer = `
import Transfer from '@para-ui/core/Transfer';
const mockData: object[] = [];
for (let i = 0; i < 5; i++) {
        mockData.push({
            key: i.toString(),
            name: \`content\${i + 1}\`,
            description: \`description of content\${i + 1}\`,
            checked: i % 2 === 0
        });
    }

<Transfer
data={mockData}
onChange={(val) => {
    //val 就是选中的值
    console.log(val)
}} />
`;

