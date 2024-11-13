/**
 * @author linhd
 * @date 2022/2/14 2:04 PM
 * @description 源码字符串
 */

const tree = [
    {
        name: '目录一',
        id: 'tree-1',
        children: []
    },
    {
        name: '目录二',
        id: 'tree-2',
        children: [
            {
                name: '目录二-下级一',
                id: 'tree-2-1',
                children: []
            }
        ]
    },
    {
        name: '目录三',
        id: 'tree-3',
        children: [
            {
                name: '目录三-下级一',
                id: 'tree-3-1',
                children: []
            },
            {
                name: '目录三-下级二',
                id: 'tree-3-2',
                children: [
                    {
                        name: '目录三-下级二-下级一',
                        id: 'tree-3-2-1'
                    }
                ]
            },
            {
                name: '目录三-下级三',
                id: 'tree-3-3',
                children: []
            }
        ]
    },
    {
        name: '目录四',
        id: 'tree-4',
        children: [
            {
                name: '目录四-下级一',
                id: 'tree-4-1'
            }
        ]
    },
    {
        name: '目录五',
        id: 'tree-5',
        children: [
            {
                name: '目录五-下级一',
                id: 'tree-5-1',
                children: []
            },
            {
                name: '目录五-下级二',
                id: 'tree-5-2',
                children: []
            }
        ]
    }
];
const list = [
    {
        name: '锚点一',
        id: 'list-1'
    },
    {
        name: '锚点二',
        id: 'list-2'
    },
    {
        name: '锚点三',
        id: 'list-3'
    },
    {
        name: '锚点四',
        id: 'list-4'
    },
    {
        name: '锚点五',
        id: 'list-5'
    }
];

const renderList = (list: any) => {
    let code = '';

    list.forEach((item: any, index: number) => {
        code += `<div className="demo-anchor-content" id="${item.id}">
                <h3>${item.name}</h3>
                <p>${item.name} - 内容</p>
                ${(item.children && renderList(item.children)) || ''}
            </div>`;
    });
    return code;
};

const listStr = JSON.stringify(list);
const listContent = renderList(list);
const treeStr = JSON.stringify(tree);
const treeContent = renderList(tree);

export const basic = `
import Anchor from '@para-ui/core/Anchor';

return (
    <div className="anchor-demo">
        <Anchor list={${listStr}} scrollId="anchor-scrollId-basic">${listContent}</Anchor>
    </div>
)
`;

export const titleDemo = `
import Anchor from '@para-ui/core/Anchor';

return (
    <div className="anchor-demo">
        <Anchor list={${listStr}} scrollId="anchor-scrollId-title" title='标题'>${listContent}</Anchor>
    </div>
)
`;

export const treeDemo = `
import Anchor from '@para-ui/core/Anchor';

return (
    <div className="anchor-demo">
        <Anchor list={${treeStr}} scrollId="anchor-scrollId-tree" title='标题' search>${treeContent}</Anchor>
    </div>
)
`;
