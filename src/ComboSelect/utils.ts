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

export const getOverlaySize = (mode: string, isRemoteLoad: boolean = false, maxHeight?: number, height?: number) => {
    let screenH = 720;
    let treeOverlay = `${maxHeight || 254}px`;
    let listOverlay = `${maxHeight || 232}px`;
    // let largeScreenH = 880;
    let largeTreeOverlayH = `${maxHeight || 338}px`;
    let largeListOverlayH = `${maxHeight || 304}px`;
    let clientH = document.documentElement.clientHeight;
    let fixHeight = height !== undefined ? 'height' : 'maxHeight';

    if (mode === 'tree') { //tree
        if (clientH <= screenH) { //小屏幕
            return isRemoteLoad ? {height: treeOverlay} : {[fixHeight]: treeOverlay};
        }
        //大屏幕
        return isRemoteLoad ? {height: largeTreeOverlayH} : {[fixHeight]: largeTreeOverlayH};
    } else if (mode === 'list') { //list
        if (clientH <= screenH) {
            return isRemoteLoad ? {height: listOverlay} : {[fixHeight]: listOverlay};
        }
        return isRemoteLoad ? {height: largeListOverlayH} : {[fixHeight]: largeListOverlayH};
    } else { //table
        return {height: `${maxHeight ?? height ?? 360}px`};
    }
};
