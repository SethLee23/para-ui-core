/*
 * @Author: ygj
 * @Date: 2024-04-09 14:21:00
 * @LastEditTime: 2024-04-09 16:47:12
 * @LastEditors: ygj
 * @Description:
 * @FilePath: /para-ui-core/docs/view/popMenu/codeString.tsx
 */

export const basicPopMenu = `
import Button from 'src/Button';
import PopMenu from 'src/PopMenu';

   const data = [
        {
            name: 'op1',
            title: '操作1',
            help: '帮助提示',
            children: [
                {
                    name: 'op1-1',
                    title: '操作1-1'
                }
            ]
        },
        {
            name: 'op2',
            title: '操作2'
        },
        {
            name: 'op3',
            disabled: true,
            disabledTip: '禁用',
            title: '操作3'
        }
    ];


return(
<>
 <PopMenu
                trigger="hover"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={data}
                contentClassName="button"
            >
                <Button variant={'outlined'}>Hover</Button>
            </PopMenu>
             <PopMenu
                trigger="click"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={data}
                contentClassName="button"
            >
                <Button variant={'outlined'}>Click</Button>
            </PopMenu>
</>)
`;

export const leftRightPopMenu = `
import Button from 'src/Button';
import PopMenu from 'src/PopMenu';

   const data = [
        {
            name: 'op1',
            title: '操作1',
            help: '帮助提示',
            children: [
                {
                    name: 'op1-1',
                    title: '操作1-1'
                }
            ]
        },
        {
            name: 'op2',
            title: '操作2'
        },
        {
            name: 'op3',
            disabled: true,
            disabledTip: '禁用',
            title: '操作3'
        }
    ];


return(
<>
 <PopMenu
                trigger="hover"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={data}
                contentClassName="button"
            >
                <Button variant={'outlined'}>Right</Button>
            </PopMenu>
             <PopMenu
                trigger="hover"
                direction="left"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={data}
                contentClassName="button"
            >
                <Button variant={'outlined'}>Left</Button>
            </PopMenu>
</>)
`;

export const customStylePopMenu = `
import Button from 'src/Button';
import PopMenu from 'src/PopMenu';

   const data = [
        {
            name: 'op1',
            title: '操作1',
            help: '帮助提示',
            children: [
                {
                    name: 'op1-1',
                    title: '操作1-1'
                }
            ]
        },
        {
            name: 'op2',
            title: '操作2'
        },
        {
            name: 'op3',
            disabled: true,
            disabledTip: '禁用',
            title: '操作3'
        }
    ];


return(
<>
 <PopMenu
                trigger="hover"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={data}
                contentClassName="button"
                  menuStyle={{ minWidth: '300px' }}
                menuClassName="pop-menu"
            >
                <Button variant={'outlined'}>Custom Style</Button>
            </PopMenu>
</>)
`;

export const customRenderPopMenu = `
import Button from 'src/Button';
import PopMenu from 'src/PopMenu';

   const data = [
        {
            name: 'op1',
            help: '帮助提示',
            render: (handle: IPopMenuHandler) => {
                return (
                    <div style={{ padding: 10 }}>
                        <Button
                            variant="text"
                            style={{ padding: 0 }}
                            onClick={() => handle.closeMenu()}
                        >
                            自定义渲染,点击关闭
                        </Button>
                    </div>
                );
            }
        },
        {
            name: 'op2',
            title: '操作2'
        },
        {
            name: 'op3',
            disabled: true,
            disabledTip: '禁用',
            title: '操作3'
        }
    ];



return(
<>
 <PopMenu
                trigger="click"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={data}
                contentClassName="button"
            >
                <Button variant={'outlined'}>Custom Menu</Button>
            </PopMenu>
</>)
`;

export const recordPathPopMenu = `
import Button from 'src/Button';
import PopMenu from 'src/PopMenu';

const [value, setValue] = React.useState<string[]>([]);
   const data = [
        {
            name: 'op1',
            title: '操作1',
            help: '帮助提示',
            children: [
                {
                    name: 'op1-1',
                    title: '操作1-1'
                }
            ]
        },
        {
            name: 'op2',
            title: '操作2'
        },
        {
            name: 'op3',
            disabled: true,
            disabledTip: '禁用',
            title: '操作3'
        }
    ];


return(
<>
 <PopMenu
                trigger="hover"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={data}
                contentClassName="button"
                value={value}
                onChange={setValue}
            >
                <Button variant={value?.length ? 'contained' : 'outlined'}>Record Path</Button>
            </PopMenu>
</>)
`;

export const groupPopMenu = `
import Button from 'src/Button';
import PopMenu from 'src/PopMenu';

   const data = [
        {
            list: [{ title: '操作1', help: '帮助提示', name: '1', children: [{ title: '子操作1-1', name: '1-1' }] }]
        },
        {
            list: [{ title: '操作2', name: '2', children: [{ title: '子操作2-1', name: '2-1' }] },{ title: '操作3', name: '3', children: [{ title: '子操作3-1', name: '3-1' }] }]
        }
    ];


return(
<>
 <PopMenu
                trigger="hover"
                direction="right"
                onClick={(name, item) => {
                    console.log(name, item);
                }}
                data={data}
                contentClassName="button"
            >
                <Button variant={'outlined'}>Group</Button>
            </PopMenu>
</>)
`;
