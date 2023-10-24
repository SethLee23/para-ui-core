export const basicCollapseBox = `
import CollapseBox from '@para-ui/core/CollapseBox';

const [open, setOpen] = useState<boolean>(false);

const clickBtn = () => {
    setOpen(!open);
}

return(
<>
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
</>)`