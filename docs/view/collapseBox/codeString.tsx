/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicCollapseBox = `
import CollapseBox from '@para-ui/core/CollapseBox';

const [open, setOpen] = useState<boolean>(false);

const clickBtn = () => {
    setOpen(!open);
}

<Button onClick={clickBtn}>{open ? '收起' : '展开'}</Button>
<CollapseBox in={open}>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
    <div>折叠面板折叠面板折叠面板</div>
</CollapseBox>
`;
