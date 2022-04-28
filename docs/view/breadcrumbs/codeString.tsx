/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */
export const basicBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '主页',
    },
    {
        label: '管理',
    },
    {
        label: '新建'
    }
];

<div style={{width: '100%'}}>
    <Breadcrumbs list={list} />
</div>
`;

export const iconBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';
import AdvancedSet from '@para-ui/icons/AdvancedSet';

const list: listOptions[] = [
    {
        label: <>
            <AdvancedSet />
            <span>主页</span>
        </>
    },
    {
        label: <>
            <AdvancedSet />
            <span>管理</span>
        </>
    },
    {
        label: <>
            <AdvancedSet />
            <span>新建</span>
        </>
    }
];

<div style={{width: '100%'}}>
    <Breadcrumbs list={list} />
</div>
`;

export const separatorBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const [separator, setSeparator] = useState<string>('/');

const clickBtn = (type: any) => () => {
    setSeparator(type);
}

const list: listOptions[] = [
    {
        label: '主页',
    },
    {
        label: '管理',
    },
    {
        label: '新建'
    }
];

<div className="para-breadcrumbs-item-btn">
    <Button variant="outlined" onClick={clickBtn('/')}>/</Button>
    <Button variant="outlined" onClick={clickBtn('>')}>{'>'}</Button>
    <Button variant="outlined" onClick={clickBtn('-')}>-</Button>
</div>
<div style={{width: '100%'}}>
    <Breadcrumbs list={list} separator={separator} />
</div>
`;

export const maxWidtnBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '主页主页主页主页主页'
    },
    {
        label: '主页主页主页主页主页',
        maxWidth: '150px'
    },
    {
        label: '新建新建'
    }
];

<Breadcrumbs list={list} maxWidth={'100px'} />
`;

export const moreBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '主页'
    },
    {
        label: '组织部门'
    },
    {
        label: '用户管理'
    },
    {
        label: '新建用户表单'
    },
    {
        label: '新建组织表单'
    },
    {
        label: '当前菜单'
    }
];

<div className="para-breadcrumbs-more-box">
    <Breadcrumbs list={list}></Breadcrumbs>
</div>

<style>
.para-breadcrumbs-more-box {
    width: 60%;
  }
</style>
`;

export const disabledBreadcrumbs = `
import Breadcrumbs, {listOptions} from '@para-ui/core/Breadcrumbs';

const list: listOptions[] = [
    {
        label: '主页主页主页主页主页',
        disabled: true
    },
    {
        label: '管理管理管理',
        disabled: true
    },
    {
        label: '新建新建'
    }
];
<div style={{width: '100%'}}>
   <Breadcrumbs list={list} />
</div>
`;
