import React, { FunctionComponent } from 'react';
import CodeBox from '../../components/codeBox';
import Tabs from 'src/Tabs';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import RadioGroup from 'src/RadioGroup';
import Badge from '../../components/badge';
import {
    basicTabs,
    whitoutPaddingTabs,
    disabledTabsItem,
    tabsWithTip,
    centerTabs,
    tabsWithEdit,
    tabsScrollable,
    trackTabs,
    tabsContainer,
    tabsRadio,
    tabsWithConfirm,
    tabsNewUsage,
    tabsPosition
} from './codeString';
import apiData, { tabPaneApi, tabPropsApi } from './api';
import './index.scss';

const { TabPane } = Tabs;

//tabs
const ParaTabs: FunctionComponent = () => {
    const [value, setValue] = React.useState<any>(0);
    const [data, setData] = React.useState<any>([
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
        },
        {
            label: 'Tab4',
            value: 3
        },
        {
            label: 'Tab5',
            value: 4
        },
        {
            label: 'Tab6',
            value: 5
        },
        {
            label: 'Tab7',
            value: 6
        },
        {
            label: 'Tab8',
            value: 7
        }
    ]);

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
    const tabsDataWithTip = [
        {
            label: 'Tab1',
            value: 0,
            showHelp: true,
            helpProps: { title: '提示1' }
        },
        {
            label: 'Tab2',
            value: 1,
            showHelp: true,
            helpProps: { title: '提示2' }
        },
        {
            label: 'Tab3',
            value: 2
        }
    ];

    const tabsDataWithDisabled = [
        {
            label: 'Tab1',
            value: '0'
        },
        {
            label: 'Tab2',
            value: 1,
            disabled: true,
            disabledTooltip: { title: '禁用提示' }
        },
        {
            label: 'Tab3',
            value: 2
        }
    ];
    const tabsDataContainer = [
        {
            label: 'Tab1',
            value: 1,
            content: 'Content of Tab Pane 1'
        },
        {
            label: 'Tab2',
            value: 2,
            content: 'Content of Tab Pane 2'
        },
        {
            label: 'Tab3',
            value: 3,
            content: 'Content of Tab Pane 3'
        }
    ];

    const dataScroll = Array(10)
        .fill(undefined)
        .map((_: undefined, i) => ({ label: `Tabs${i + 1}`, value: i }));

    //change
    const handleChange = (value: any, selectItem: any): void => {
        setValue(value);
        console.log('::::onchange', value, selectItem);
    };

    const handleEdit = (tab: any) => {
        const idx = data.findIndex((_: any) => _.value === tab.value);
        data.splice(idx, 1);
        setData([...data]);
        setValue(0);
    };

    const handleAdd = () => {
        data.push({
            label: 'New Tab',
            value: Math.ceil(Math.random() * 100)
        });
        setData([...data]);
    };

    const handleTabsRadioChange = (radioValue: any) => {
        console.log('radioValue', radioValue);
    };

    const handleNewChange = (key: string) => {
        console.log(key);
    };
    const [place, setPlace] = React.useState<any>('left');
    const onRadioChange = (val: string) => {
        setPlace(val);
    };

    return (
        <div className={'paraui-tabs-demo'}>
            <Title
                name={'标签页'}
                badge={
                    <Badge
                        content={'rc-tabs'}
                        link={'https://www.npmjs.com/package/rc-tabs'}
                    />
                }
            >
                代码演示
            </Title>
            <CodeBox
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                code={basicTabs}
                title={'基本'}
                description={'默认选中第一项。'}
            >
                <Tabs
                    data={tabsData}
                    value={value}
                    onChange={handleChange}
                />
            </CodeBox>
            <CodeBox
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                code={whitoutPaddingTabs}
                title={'主轴无间距'}
                description={'取消选项卡导航栏主轴方向的20px间距'}
            >
                <></>
            </CodeBox>
            <CodeBox
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                code={disabledTabsItem}
                title={'禁用'}
                description={'禁用某一项。'}
            >
                <Tabs
                    data={tabsDataWithDisabled}
                    value={value}
                    onChange={handleChange}
                />
            </CodeBox>
            <CodeBox
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                code={tabsWithTip}
                title={'帮助提示'}
                description={'带有帮助提示。'}
            >
                <Tabs
                    data={tabsDataWithTip}
                    value={value}
                    onChange={handleChange}
                />
            </CodeBox>
            <CodeBox
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                code={centerTabs}
                title={'居中'}
                description={'标签居中展示。'}
            >
                <Tabs
                    data={tabsData}
                    value={value}
                    onChange={handleChange}
                    centered
                />
            </CodeBox>
            <CodeBox
                code={tabsWithEdit}
                title={'带有关闭和新增'}
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                description={'标签页支持关闭、新增选项。'}
            >
                <Tabs
                    data={data}
                    value={value}
                    editable
                    showAdd
                    onChange={handleChange}
                    onEdit={handleEdit}
                    onAdd={handleAdd}
                />
            </CodeBox>
            <CodeBox
                code={tabsWithConfirm}
                title={'带有删除确认框'}
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                description={'标签页带有删除确认框。'}
            >
                <Tabs
                    data={data}
                    editable
                    onEdit={handleEdit}
                    onAdd={handleAdd}
                    showPopConfirm
                />
            </CodeBox>
            <CodeBox
                code={tabsScrollable}
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                title={'滚动'}
                description={'可滚动容纳更多标签。'}
            >
                <section style={{ width: '500px' }}>
                    <Tabs
                        data={dataScroll}
                        value={value}
                        onChange={handleChange}
                    />
                </section>
            </CodeBox>
            <CodeBox
                code={tabsPosition}
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                title={'位置'}
                description={'有四个位置，tabPosition="left|right|top|bottom"。'}
            >
                <RadioGroup
                    list={[
                        {
                            label: 'left',
                            name: 'left'
                        },
                        {
                            label: 'right',
                            name: 'right'
                        },
                        {
                            label: 'top',
                            name: 'top'
                        },
                        {
                            label: 'bottom',
                            name: 'bottom'
                        }
                    ]}
                    onChange={onRadioChange}
                    value={place}
                />
                <br />
                <br />
                <Tabs
                    data={tabsData}
                    tabPosition={place}
                />
            </CodeBox>
            {/* <CodeBox
        code={cardTabs}
        components={{ Tabs, RadioGroup, Badge, TabPane }}
        title={"卡片式页签"}
        description={"提供卡片式页签样式。"}
      >
        <Tabs
          mode={"card"}
          data={tabsData}
          value={value}
          onChange={handleChange}
        />
      </CodeBox> */}
            <CodeBox
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                code={trackTabs}
                title={'轨道式页签'}
                description={'提供轨道式页签样式。'}
            >
                <p style={{ marginBottom: 20 }}>轨道式页签</p>
                <Tabs
                    mode={'track'}
                    data={tabsData}
                    value={value}
                    onChange={handleChange}
                />
                <section style={{ width: '500px' }}>
                    <p style={{ marginBottom: 20, marginTop: 20 }}>轨道式页签:带滚动</p>
                    <Tabs
                        mode={'track'}
                        data={dataScroll}
                        value={value}
                        onChange={handleChange}
                    />
                    <p style={{ marginBottom: 20, marginTop: 20 }}>轨道式页签: 带滚动和新增</p>
                    <Tabs
                        mode={'track'}
                        editable
                        onEdit={handleEdit}
                        onAdd={handleAdd}
                        data={data}
                        value={value}
                        onChange={handleChange}
                    />
                </section>
            </CodeBox>
            <CodeBox
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                code={tabsContainer}
                title={'页签容器'}
                description={'页签容器。'}
            >
                <p>usage1</p>
                <br />
                <Tabs
                    mode={'card-container'}
                    data={tabsDataContainer}
                />
                <br />
                <br />
                <p>usage2</p>
                <br />
                <Tabs type={'card-container'}>
                    <TabPane
                        tab="Tab1"
                        key="1"
                    >
                        Content of Tab Pane 1
                    </TabPane>
                    <TabPane
                        tab="Tab2"
                        key="2"
                    >
                        Content of Tab Pane 2
                    </TabPane>
                    <TabPane
                        tab="Tab3"
                        key="3"
                    >
                        Content of Tab Pane 3
                    </TabPane>
                </Tabs>
            </CodeBox>
            <CodeBox
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                code={tabsRadio}
                title={'开启单选'}
                description={'标签页支持单选。'}
            >
                <Tabs
                    mode={'card-container'}
                    data={tabsDataContainer}
                    radio={true}
                    defaultRadioValue={2}
                    onRadioChange={handleTabsRadioChange}
                />
            </CodeBox>
            <CodeBox
                code={tabsNewUsage}
                components={{ Tabs, RadioGroup, Badge, TabPane }}
                title={'TabPane用法'}
                description={'提供TabPane用法。'}
            >
                <Tabs
                    defaultActiveKey="2"
                    onChange={handleNewChange}
                >
                    <TabPane
                        tab="Tab1"
                        key="1"
                    >
                        Content of Tab Pane 1
                    </TabPane>
                    <TabPane
                        tab="Tab2"
                        key="2"
                    >
                        Content of Tab Pane 2
                    </TabPane>
                    <TabPane
                        tab="Tab3"
                        key="3"
                    >
                        Content of Tab Pane 3
                    </TabPane>
                </Tabs>
            </CodeBox>
            <APITable data={apiData} />
            <APITable
                data={tabPropsApi}
                showApi={false}
                subTitle={'TabProps'}
            />
            <APITable
                data={tabPaneApi}
                showApi={false}
                subTitle={'Tabs.TabPane'}
            />
        </div>
    );
};

export default ParaTabs;
