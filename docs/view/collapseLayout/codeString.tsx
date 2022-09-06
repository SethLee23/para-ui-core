/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicAutoBox = `
import AutoBox from '@para-ui/core/AutoBox';

const list = [
    <Button variant={"outlined"}>按钮1</Button>,
    <Button variant={"outlined"}>按钮2</Button>,
    <Button variant={"outlined"}>按钮3</Button>,
    <Button variant={"outlined"}>按钮4</Button>,
    <Button variant={"outlined"}>按钮5</Button>,
]

return (
    <AutoBox list={list} />
)

<style>
    .paraui-auto-box {
        & > button {
          margin-right: 10px;
        }
    }
</style>
`;
