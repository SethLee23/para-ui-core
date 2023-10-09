import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tree, {DataNode} from 'src/Tree';
import Switch from 'src/Switch';
import TextField from 'src/TextField';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicTree,
    overflowTree,
    controlTree,
    asyncLoadTree,
    showLineTree,
    radioTree,
    remoteLoadTree,
    localSearchTree,
    showActionsTree
} from './codeString';
import apiData, {treeNodeApi} from './api';
import ProjectIcon from "@para-ui/icons/Project";
import './index.scss';

//tree
const ParaTree: FunctionComponent = () => {
    const treeData = [
        {
            title: 'parent 1',
            key: '0-0',
            children: [
                {
                    title: 'parent 1-0',
                    key: '0-0-0',
                    disabled: true,
                    children: [
                        {
                            title: 'leaf',
                            key: '0-0-0-0',
                            disableCheckbox: true,
                        },
                        {
                            title: 'leaf',
                            key: '0-0-0-1',
                        },
                    ],
                },
                {
                    title: 'parent 1-1',
                    key: '0-0-1',
                    children: [{title: <span style={{color: '#3666d6'}}>custom node</span>, key: '0-0-1-0'}],
                },
            ],
        },
    ];

    const treeDataOverflow = [
        {
            title: 'parent 1parent 1parent 1parent 1parent 1parent 1parent 1',
            key: '0-0',
            children: [
                {
                    title: 'parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0 parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0parent 1-0',
                    key: '0-0-0',
                    children: [
                        {
                            title: 'leaf',
                            key: '0-0-0-0',
                        }
                    ],
                }
            ]
        },
        {
            title: 'parent 2',
            key: '0-1',
            children: [
                {
                    title: 'parent 2-0parent 2-0parent 2-0parent 2-0parent 2-0',
                    key: '0-1-0',
                    children: [
                        {
                            title: 'leaf',
                            key: '0-1-0-0',
                        }
                    ]
                }
            ]
        },
    ];

    const treeDataControl = [
        {
            title: '0-0',
            key: '0-0',
            children: [
                {
                    title: '0-0-0',
                    key: '0-0-0',
                    children: [
                        {title: '0-0-0-0', key: '0-0-0-0'},
                        {title: '0-0-0-1', key: '0-0-0-1'},
                        {title: '0-0-0-2', key: '0-0-0-2'},
                    ],
                }
            ]
        },
        {
            title: '0-1',
            key: '0-1',
            children: [
                {title: '0-1-0-0', key: '0-1-0-0'},
                {title: '0-1-0-1', key: '0-1-0-1'},
                {title: '0-1-0-2', key: '0-1-0-2'},
            ],
        },
        {
            title: '0-2',
            key: '0-2',
        }
    ];

    const treeDataSearch = [
        {
            title: '0-0',
            key: '0-0',
            children: [
                {
                    title: '0-0-0',
                    key: '0-0-0',
                    parentId: '0-0',
                    children: [
                        {title: '0-0-0-0', key: '0-0-0-0', parentId: '0-0-0'},
                        {title: '0-0-0-1', key: '0-0-0-1', parentId: '0-0-0'},
                        {title: '0-0-0-2', key: '0-0-0-2', parentId: '0-0-0'},
                    ],
                },
                {
                    title: '0-0-1',
                    key: '0-0-1',
                    children: [
                        {title: '0-0-1-0', key: '0-0-1-0', parentId: '0-0-1'},
                        {title: '0-0-1-1', key: '0-0-1-1', parentId: '0-0-1'},
                        {title: '0-0-1-2', key: '0-0-1-2', parentId: '0-0-1'},
                    ],
                },
                {
                    title: '0-0-2',
                    key: '0-0-2',
                },
            ],
        },
        {
            title: '0-1',
            key: '0-1',
            children: [
                {title: '0-1-0-0', key: '0-1-0-0', parentId: '0-1'},
                {title: '0-1-0-1', key: '0-1-0-1', parentId: '0-1'},
                {title: '0-1-0-2', key: '0-1-0-2', parentId: '0-1'},
            ],
        },
        {
            title: '0-2',
            key: '0-2',
        }
    ];

    const onSelect = (selectedKeys: React.Key[], info: any) => {
        console.log('selected', selectedKeys, info);
    };

    const onCheck = (checkedKeys: React.Key[], info: any) => {
        console.log('onCheck', checkedKeys, info);
    };
    const treeDateSearchRef = React.useRef(treeDataSearch);
    const [expandedKeys, setExpandedKeys] = React.useState<React.Key[]>(['0-0-0', '0-0-1']);
    const [checkedKeys, setCheckedKeys] = React.useState<React.Key[]>(['0-0-0']);
    const [selectedKeys, setSelectedKeys] = React.useState<React.Key[]>([]);

    const onExpandControl = (expandedKeysValue: React.Key[]) => {
        console.log('onExpandControl', expandedKeysValue);
        setExpandedKeys(expandedKeysValue);
    };

    const onCheckControl = (checkedKeysValue: React.Key[], info: any) => {
        console.log('onCheckControl', checkedKeysValue, info);
        setCheckedKeys(checkedKeysValue);
    };

    const onSelectControl = (selectedKeysValue: React.Key[], info: any) => {
        console.log('onSelectControl', info);
        setSelectedKeys(selectedKeysValue);
    };

    const initTreeData: DataNode[] = [
        {title: 'Expand to load', key: '0'},
        {title: 'Expand to load', key: '1'},
        {title: 'Tree Node', key: '2', isLeaf: true},
    ];

    const [loadTreeData, setLoadTreeData] = React.useState(initTreeData);

    const updateTreeData = (list: DataNode[], key: React.Key, children: DataNode[]): DataNode[] => {
        return list.map(node => {
            if (node.key === key) {
                return {
                    ...node,
                    children,
                };
            }
            if (node.children) {
                return {
                    ...node,
                    children: updateTreeData(node.children, key, children),
                };
            }
            return node;
        });
    };
    const onLoadData = ({key, children}: any) => {
        return new Promise<void>(resolve => {
            if (children) {
                resolve();
                return;
            }
            setTimeout(() => {
                setLoadTreeData((origin: DataNode[]) =>
                    updateTreeData(origin, key, [
                        {title: 'Child Node', key: `${key}-0`},
                        {title: 'Child Node', key: `${key}-1`},
                    ]),
                );

                resolve();
            }, 1000);
        });
    };

    const [showLine, setShowLine] = React.useState<boolean | { showLeafIcon: boolean }>(true);
    const [showIcon, setShowIcon] = React.useState<boolean>(false);
    const [showLeafIcon, setShowLeafIcon] = React.useState<boolean>(true);

    const onSetLeafIcon = (checked: boolean) => {
        setShowLeafIcon(checked);
        setShowLine({showLeafIcon: checked});
    };

    const onSetShowLine = (checked: boolean) => {
        setShowLine(checked ? {showLeafIcon} : false);
    };
    const [value, setValue] = React.useState<string>('');
    const [valueR, setValueR] = React.useState<string>('');
    const [localParam, setLocalParam] = React.useState({searchKey: 'title', searchValue: value});
    const timerRef = React.useRef(-1);
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
            setLocalParam({searchKey: 'title', searchValue: e.target.value});
        }, 1000);
    };
    const onChangeR = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValueR(e.target.value);
    };

    const handleActionsCallback = (nodeData: DataNode, type: 'add' | 'edit' | 'enable' | 'del' | string) => {
        console.log('actionsCallback:::', type, nodeData);
    };

    return (
        <div className={'paraui-tree-demo'}>
            <Title name={'树形控件'}>代码演示</Title>
            <CodeBox code={basicTree} title={'基本'} description={'最简单的用法，展示可勾选，可选中，禁用，默认展开等功能。'}>
                <Tree
                    checkable
                    defaultExpandedKeys={['0-0-0', '0-0-1']}
                    defaultSelectedKeys={['0-0-0', '0-0-1']}
                    defaultCheckedKeys={['0-0-0', '0-0-1']}
                    onSelect={onSelect}
                    onCheck={onCheck}
                    treeData={treeData}
                />
            </CodeBox>
            <CodeBox code={overflowTree} title={'文字溢出显示'} description={'添加 blockNode 属性，文字超出容器时鼠标悬浮显示。'}>
                <div style={{width: 560}}>
                    <Tree
                        treeData={treeDataOverflow}
                        blockNode={true}
                    />
                </div>
            </CodeBox>
            <CodeBox code={controlTree} title={'受控操作示例'} description={'受控操作示例。'}>
                <Tree
                    checkable
                    onExpand={onExpandControl}
                    expandedKeys={expandedKeys}
                    onCheck={onCheckControl}
                    checkedKeys={checkedKeys}
                    onSelect={onSelectControl}
                    selectedKeys={selectedKeys}
                    treeData={treeDataControl}
                />
            </CodeBox>
            <CodeBox code={asyncLoadTree} title={'异步数据加载（支持分页）'} description={`点击展开节点，动态加载数据。
            添加 asyncLoad 属性可开启同样的逻辑，
            开启后不要传递 loadData 属性，需把数据请求放在组件内部执行。异步加载时，pagination 属性控制是否分页，分页数据格式 {list,page,size,total}`}>
                <Tree loadData={onLoadData} treeData={loadTreeData}/>
            </CodeBox>
            <CodeBox code={showLineTree} title={'连接线'}
                     description={'节点之间带连接线的树，常用于文件目录结构。使用 showLine 开启，可以用 switcherIcon 修改图标。'}>
                <div style={{marginBottom: 16}}>
                    showLine: <Switch checked={!!showLine} onChange={onSetShowLine}/>
                    <br/>
                    <br/>
                    showIcon: <Switch checked={showIcon} onChange={setShowIcon}/>
                    <br/>
                    <br/>
                    showLeafIcon: <Switch checked={showLeafIcon} onChange={onSetLeafIcon}/>
                </div>
                <Tree
                    showLine={showLine}
                    showIcon={showIcon}
                    treeData={treeDataControl}
                    icon={<ProjectIcon/>}
                />
            </CodeBox>
            <CodeBox code={remoteLoadTree} title={'远程加载数据'} description={'提供快捷简单的远程加载数据。'}>
                <TextField
                    value={valueR}
                    onChange={onChangeR}
                    allowClear
                    placeholder="Search"
                />
                <Tree ctx={'demo'}
                      url={'/list/all'}
                      pagination={true}
                      style={{height: '300px', overflow: 'auto'}}
                      params={{page: 1, size: 10, searchValue: valueR}}
                      replaceFields={{key: 'key', title: 'name'}}
                      requestCallback={(data: any) => {
                          if (valueR !== '') return [];
                          return data;
                      }}
                />
            </CodeBox>
            <CodeBox code={localSearchTree} title={'本地搜索'} description={'可本地搜索的树。'}>
                <TextField
                    value={value}
                    onChange={onChange}
                    allowClear
                    placeholder="Search"
                />
                <Tree treeData={treeDateSearchRef.current}
                      localFilter={true}
                      localParams={localParam}
                      selectedKeys={selectedKeys}
                      onSelect={(selectedKeys: any) => {
                          setSelectedKeys(selectedKeys);
                      }}
                />
            </CodeBox>
            <CodeBox code={showActionsTree} title={'节点内置操作'} description={`showActions 可开启树节点内置操作按钮。`}>
                <Tree treeData={treeDataControl}
                      actionsCallback={handleActionsCallback}
                    //启用全部内置按钮
                      showActions={true}

                    //传入false或不传，则不显示对应按钮
                    //   showActions={{
                    //       add: true,
                    //       edit: true,
                    //       // enable: true,
                    //       del: false
                    //   }}

                    //自定义按钮
                    //   showActions={{
                    //       add: true,
                    //       del: true,
                    //       customizeActions: [
                    //           {text: '自定义', icon: <ProjectIcon/>, action: 'test'},
                    //       ]
                    //   }}

                    //自定义按钮text和icon
                    //   showActions={{
                    //       add: {text: 'new', icon: <BlacklistAdd/>},
                    //       del: true
                    //   }}

                    //根据节点数据，判断是否显示按钮
                    //   showActions={{
                    //       add: (node: DataNode) => node.key !== '0-0',
                    //       edit: true,
                    //       del: true
                    //   }}
                />
            </CodeBox>

            <APITable data={apiData} subTitle={'Tree props'}/>
            <APITable data={treeNodeApi} showApi={false} subTitle={'TreeNode props'}/>
        </div>
    );
};

export default ParaTree;
