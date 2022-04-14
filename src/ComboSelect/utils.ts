//popover anchor origin
export const anchorOriginMap: { [index: string]: any } = {
    'lt': {
        vertical: 'top',
        horizontal: 'left'
    },
    'lc': {
        vertical: 'center',
        horizontal: 'left'
    },
    'lb': {
        vertical: 'bottom',
        horizontal: 'left'
    },
    'ct': {
        vertical: 'top',
        horizontal: 'center'
    },
    'cc': {
        vertical: 'center',
        horizontal: 'center'
    },
    'cb': {
        vertical: 'bottom',
        horizontal: 'center'
    },
    'rt': {
        vertical: 'top',
        horizontal: 'right'
    },
    'rc': {
        vertical: 'center',
        horizontal: 'right'
    },
    'rb': {
        vertical: 'bottom',
        horizontal: 'right'
    }
};
//获取替换字段
export const getReplaceField = (mode: string, repl: any, tableP: any, treeP: any) => {
    let t = {};
    if (mode === 'tree')
        t = treeP?.replaceFields;
    else
        t = tableP?.replaceFields;
    return {...repl, ...t};
};
//to array
export const toArray = (list: any): any[] => {
    if (!list) return [];
    return Array.isArray(list) ? list : (JSON.stringify(list) === '{}' ? [] : [list]);
};

export const isRemoteLoad = (mode: string, props: any) => {
    if (mode === 'table') {
        return !(props && Array.isArray(props.data))
    }
    return !(props && Array.isArray(props.treeData));
};

export const getOverlaySize = () => {
    let clientW = document.documentElement.clientWidth;
    let clientH = document.documentElement.clientHeight;
};
