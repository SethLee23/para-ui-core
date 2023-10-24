/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '首级菜单',
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const clickItem = (item: listOptions) => {
    console.log(item)
}

return(
    <>
        <div style={{width: '100%'}}>
            <Breadcrumbs list={list} isBack={true} onClickItem={clickItem} />
        </div>
    </>
)


`;

export const numBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '首级菜单',
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const clickItem = (item: listOptions) => {
    console.log(item)
}

return(
    <>
        <div style={{width: '100%'}}>
        <Breadcrumbs list={list} minNum={0} isBack={true} onClickItem={clickItem} />
        </div>
    </>
)
`;

export const separatorIconBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';
import AdvancedSet from "@para-ui/icons/AdvancedSet";

const [separator, setSeparator] = useState<string>('/');
const list: listOptions[] = [
    {
        label: <>
            <AdvancedSet />
            <span>首页菜单</span>
        </>,
    },
    {
        label: '二级菜单二级菜单二级菜单',
    },
    {
        label: <>
            <AdvancedSet />
            <span>首页菜单</span>
        </>
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const clickBtn = (type: any) => () => {
    setSeparator(type);
}

const clickItem = (item: listOptions) => {
    console.log(item)
}

return(
    <>
        <div className="para-breadcrumbs-item-btn">
            <Button variant="outlined" onClick={clickBtn('/')}>/</Button>
            <Button variant="outlined" onClick={clickBtn('>')}>{'>'}</Button>
            <Button variant="outlined" onClick={clickBtn('-')}>-</Button>
        </div>
        <div style={{width: '100%'}}>
            <Breadcrumbs list={list} separator={separator} isBack={true} onClickItem={clickItem} />
        </div>
    </>
)


`;

export const shrinkBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '首级菜单',
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const clickItem = (item: listOptions) => {
    console.log(item)
}

return(
    <>
        <div style={{width: '100%'}}>
            <Breadcrumbs list={list} isShrink={false} isBack={true} onClickItem={clickItem} />
        </div>
    </>
)


`;

export const widthBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '首级菜单',
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const clickItem = (item: listOptions) => {
    console.log(item)
}

return(
    <>
        <div style={{width: '100%'}}>
            <Breadcrumbs list={list} isBack={true} maxWidth={'100px'} onClickItem={clickItem} />
        </div>
    </>
)


`;

export const disabledBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '首级菜单',
        disabled: true,
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const clickItem = (item: listOptions) => {
    console.log(item)
}

return(
    <>
        <div style={{width: '100%'}}>
             <Breadcrumbs list={list} isBack={true} onClickItem={clickItem} />
        </div>
    </>
)


`;

export const backBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';
import ArrowLeft from "@para-ui/icons/ArrowLeft";

const list: listOptions[] = [
    {
        label: '首级菜单',
    },
    {
        label: '二级菜单二级菜单二级菜单二级菜单',
    },
    {
        label: '三级菜单'
    },
    {
        label: '四级菜单'
    },
    {
        label: '当前菜单'
    }
];

const clickItem = (item: listOptions) => {
    console.log(item)
}

return(
    <>
        <div style={{width: '100%'}}>
            <Breadcrumbs
                list={list}
                isBack={true}
                onClickItem={clickItem}
                 backRender={(
                    <>
                        <ArrowLeft />
                        <span>返回上级</span>
                    </>
                )}
            />
        </div>
    </>
)
`;
