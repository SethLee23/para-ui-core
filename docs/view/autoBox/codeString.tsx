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
`;

export const customMoreAutoBox = `
import AutoBox from '@para-ui/core/AutoBox';
const [open, setOpen] = useState<boolean>(false)
const [moreBol, setMoreBol] = useState<boolean>(false)
const [list] = useState<any>([
    <Button variant={"outlined"}>按钮1</Button>,
    <Button variant={"outlined"}>按钮2</Button>,
    <Button variant={"outlined"}>按钮3</Button>,
    <Button variant={"outlined"}>按钮4</Button>,
    <Button variant={"outlined"}>按钮5</Button>,
])
const posDom = useRef<any>();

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
`;
