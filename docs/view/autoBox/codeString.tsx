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

/*<style>
    .paraui-auto-box {
        & > button {
          margin-right: 10px;
        }
    }
</style>*/
`;

export const showNumAutoBox = `
import AutoBox from '@para-ui/core/AutoBox';

const list = [
    <Button variant={"outlined"}>按钮1</Button>,
    <Button variant={"outlined"}>按钮2</Button>,
    <Button variant={"outlined"}>按钮3</Button>,
    <Button variant={"outlined"}>按钮4</Button>,
    <Button variant={"outlined"}>按钮5</Button>,
]

return (
    <AutoBox list={list} showNum={3}/>
)

/*<style>
    .paraui-auto-box {
        & > button {
          margin-right: 10px;
        }
    }
</style>*/
`;

export const customContentAutoBox = `
import AutoBox from '@para-ui/core/AutoBox';

const list = [
    <Button variant={"outlined"}>按钮1</Button>,
    <Button variant={"outlined"}>按钮2</Button>,
    <Button variant={"outlined"}>按钮3</Button>,
    <Button variant={"outlined"}>按钮4</Button>,
    <Button variant={"outlined"}>按钮5</Button>,
]

return (
    <AutoBox
        list={list}
        moreCustomize={<Button variant={"outlined"}>更多</Button>}
    />
)

/*<style>
    .paraui-auto-box {
        & > button {
          margin-right: 10px;
        }
    }
</style>*/
`;

export const customMoreAutoBox = `
import AutoBox from '@para-ui/core/AutoBox';
const [open, setOpen] = React.useState<boolean>(false)
const [moreBol, setMoreBol] = React.useState<boolean>(false)
const [list] =  React.useState<any>([
    <Button variant={"outlined"}>按钮1</Button>,
    <Button variant={"outlined"}>按钮2</Button>,
    <Button variant={"outlined"}>按钮3</Button>,
    <Button variant={"outlined"}>按钮4</Button>,
    <Button variant={"outlined"}>按钮5</Button>,
])
const posDom = React.useRef<any>();

const clickbtn = () => {
    if (!moreBol) return;
    console.log('打开')
    setOpen(true);
}

const closeFunc = () => {
    console.log('关闭')
    setOpen(false);
}

const showMore = (bol: boolean) => {
    setMoreBol(bol);
}

return (
    <div className={'custom-parui-auto-box'}>
        <AutoBox
            list={list}
            anchorEl={posDom.current}
            hideMore={true}
            openMore={open}
            onCloseMore={closeFunc}
            onShowMore={showMore}
        />
        <div ref={posDom} onClick={clickbtn}>
            <Button variant={"outlined"}>更多</Button>
        </div>
    </div>
)

/*<style>
    .custom-parui-auto-box {
        display: flex;
        
        .paraui-auto-box {
            & > button {
                margin-right: 10px;
            }
            width: calc(100% - 70px);
        }
    }
</style>*/
`;
