import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Tabs from 'src/Tabs';
import TabsRc from 'src/TabsRc';
import Button from "src/Button";
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {
    basicTabs,
    disabledTabsItem,
    tabsWithTip,
    centerTabs,
    tabsWithEdit,
    tabsScrollable,
    cardTabs,
    trackTabs
} from './codeString';
import apiData from './api';
import './index.scss';

const {TabPane} = TabsRc;

//tabs
const ParaTabs: FunctionComponent = () => {
    const [value, setValue] = React.useState<any>(0);
    const [data, setData] = React.useState<any>([
        {
            label: 'Tab1',
            value: 0,
        },
        {
            label: 'Tab2',
            value: 1
        },
        {
            label: 'Tab3',
            value: 2
        }
    ]);
    const initialPanes = [
        {title: 'Tab 1', content: 'Content of Tab 1', key: '1'},
        {title: 'Tab 2', content: 'Content of Tab 2', key: '2'},
        {
            title: 'Tab 3',
            content: 'Content of Tab 3',
            key: '3',
            closable: false,
        },
    ];

    const [activeKey, setActiveKey] = React.useState(initialPanes[0].key);
    const [panes, setPanes] = React.useState(initialPanes);
    const newTabIndex = React.useRef(0);

    const onChange = (newActiveKey: string) => {
        setActiveKey(newActiveKey);
        setValue(newActiveKey)
    };

    const add = () => {
        const newActiveKey = `newTab${newTabIndex.current++}`;
        const newPanes = [...panes];
        newPanes.push({title: 'New Tab', content: 'Content of new Tab', key: newActiveKey});
        setPanes(newPanes);
        setActiveKey(newActiveKey);
    };

    const remove = (targetKey: string) => {
        let newActiveKey = activeKey;
        let lastIndex = -1;
        panes.forEach((pane, i) => {
            if (pane.key === targetKey) {
                lastIndex = i - 1;
            }
        });
        const newPanes = panes.filter(pane => pane.key !== targetKey);
        if (newPanes.length && newActiveKey === targetKey) {
            if (lastIndex >= 0) {
                newActiveKey = newPanes[lastIndex].key;
            } else {
                newActiveKey = newPanes[0].key;
            }
        }
        setPanes(newPanes);
        setActiveKey(newActiveKey);
    };

    const onEdit = (item: any, targetKey: any, action?: 'add' | 'remove') => {
        console.log('onedit:::', item, targetKey, action)
        if (action === 'add') {
            add();
        } else {
            remove(targetKey);
        }
    };

    const tabsData = [
        {
            label: 'Tab1',
            value: 0
        },
        {
            label: 'Tab2',
            value: 1
        },
        {
            label: 'Tab3',
            value: 2
        }
    ];

    const tabsDataWithDisabled = [
        {
            label: 'Tab1',
            value: '0',
        },
        {
            label: 'Tab2',
            value: 1,
            disabled: true
        },
        {
            label: 'Tab3',
            value: 2
        }
    ];
    const dataScroll = Array(10).fill(undefined).map((_: undefined, i) => ({label: `Tabs${i + 1}`, value: i}));

    //change
    const handleChange = (value: any, selectItem: any): void => {
        setValue(value);
        console.log('::::onchange', value, selectItem);
    };

    const handleEdit = (tab: any) => {
        // let idx = data.findIndex((_: any) => _.value === tab.value);
        // data.splice(idx, 1);
        // setData([...data]);
        // setValue(0);
    };

    const handleAdd = () => {
        console.log('add:::')
        data.push({
            label: 'New Tab',
            value: Math.ceil(Math.random() * 100)
        });
        setData([...data]);
    };
    return (
        <CodeBox code={basicTabs} title={'基本'} description={'默认选中第一项。'}>
            <TabsRc defaultActiveKey="1">
                <TabPane tab="Tab 1" key="1">
                    Content of Tab Pane 1
                </TabPane>
                <TabPane tab="Tab 2" key="2">
                    Content of Tab Pane 2
                </TabPane>
                <TabPane tab="Tab 3" key="3">
                    Content of Tab Pane 3
                </TabPane>
            </TabsRc>
            <TabsRc defaultActiveKey="1">
                <TabPane tab="Tab 1" key="1">
                    Tab 1
                </TabPane>
                <TabPane tab="Tab 2" disabled key="2">
                    Tab 2
                </TabPane>
                <TabPane tab="Tab 3" key="3">
                    Tab 3
                </TabPane>
            </TabsRc>
            <TabsRc defaultActiveKey="1" centered>
                <TabPane tab="Tab 1" key="1">
                    Content of Tab Pane 1
                </TabPane>
                <TabPane tab="Tab 2" key="2">
                    Content of Tab Pane 2
                </TabPane>
                <TabPane tab="Tab 3" key="3">
                    Content of Tab Pane 3
                </TabPane>
            </TabsRc>
            <TabsRc defaultActiveKey="1" style={{height: 220}}>
                {[...Array.from({length: 20}, (_, i) => i)].map(i => (
                    <TabPane tab={`Tab-${i}`} key={i} disabled={i === 15}>
                        Content of tab {i}
                    </TabPane>
                ))}
            </TabsRc>
            <TabsRc tabPosition={'top'}
                    tabBarExtraContent={<Button variant={'outlined'} size={'small'}>Extra Action</Button>}>
                <TabPane tab="Tab 1" key="1">
                    Content of tab 1
                </TabPane>
                <TabPane tab="Tab 2" key="2">
                    Content of tab 2
                </TabPane>
                <TabPane tab="Tab 3" key="3">
                    Content of tab 3
                </TabPane>
            </TabsRc>
            <TabsRc type={'card-container'}>
                <TabPane tab="Tab 1" key="1">
                    Content of Tab Pane 1
                </TabPane>
                <TabPane tab="Tab 2" key="2">
                    Content of Tab Pane 2
                </TabPane>
                <TabPane tab="Tab 3" key="3">
                    Content of Tab Pane 3
                </TabPane>
            </TabsRc>
            <TabsRc mode={'editable-card'} onChange={onChange} activeKey={activeKey} onEdit={onEdit}>
                {panes.map(pane => (
                    <TabPane tab={pane.title} key={pane.key} closable={pane.closable}>
                        {/*{pane.content}*/}
                    </TabPane>
                ))}
            </TabsRc>
            <TabsRc data={data}
                    defaultActiveKey={value}
                    editable={true}
                    showAdd={true}
                    onEdit={onEdit}
                    onAdd={handleAdd}
                    showPopConfirm
            />
        </CodeBox>
    )

    return (
        <div className={'paraui-tabs-demo'}>
            <Title name={'标签页'}>代码演示</Title>
            <CodeBox code={basicTabs} title={'基本'} description={'默认选中第一项。'}>
                {/*<Tabs data={tabsData} value={value} onChange={handleChange}/>*/}
                <TabsRc defaultActiveKey="1">
                    <TabPane tab="Tab 1" key="1">
                        Content of Tab Pane 1
                    </TabPane>
                    <TabPane tab="Tab 2" key="2">
                        Content of Tab Pane 2
                    </TabPane>
                    <TabPane tab="Tab 3" key="3">
                        Content of Tab Pane 3
                    </TabPane>
                </TabsRc>
            </CodeBox>
            <CodeBox code={disabledTabsItem} title={'禁用'} description={'禁用某一项。'}>
                <Tabs data={tabsDataWithDisabled} value={value} onChange={handleChange}/>
            </CodeBox>
            <CodeBox code={tabsWithTip} title={'文字提示'} description={'标签文字提示。'}>
                <Tabs data={tabsData} value={value} onChange={handleChange} showToolTip/>
            </CodeBox>
            <CodeBox code={centerTabs} title={'居中'} description={'标签居中展示。'}>
                <Tabs data={tabsData} value={value} onChange={handleChange} centered/>
            </CodeBox>
            <CodeBox code={tabsWithEdit} title={'带有关闭和新增'} description={'标签页支持关闭、新增选项。'}>
                <Tabs data={data}
                      value={value}
                      editable
                      showAdd
                      variant={'scrollable'}
                      onChange={handleChange}
                      onEdit={handleEdit}
                      onAdd={handleAdd}
                />
            </CodeBox>
            <CodeBox code={tabsScrollable} title={'滚动'} description={'可滚动容纳更多标签。'}>
                <section style={{width: '500px'}}>
                    <Tabs data={dataScroll} value={value} onChange={handleChange} variant={'scrollable'}/>
                </section>
            </CodeBox>
            <CodeBox code={cardTabs} title={'卡片式页签'} description={'提供卡片式页签样式。'}>
                <Tabs mode={'card'} data={tabsData} value={value} onChange={handleChange}/>
            </CodeBox>
            <CodeBox code={trackTabs} title={'轨道式页签'} description={'提供轨道式页签样式。'}>
                <Tabs mode={'track'} data={tabsData} value={value} onChange={handleChange}/>
            </CodeBox>
            <APITable data={apiData}/>
        </div>
    );
};

export default ParaTabs;
