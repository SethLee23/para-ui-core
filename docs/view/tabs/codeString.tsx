/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicTabs = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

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

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

return(
    <>
        <Tabs data={tabsData} value={value} onChange={handleChange}/>
    </>
)
`;

export const whitoutPaddingTabs = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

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

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

return(
    <>
        <Tabs data={tabsData} value={value} onChange={handleChange} navWithPadding={false} />
    </>
)
`;

export const disabledTabsItem = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

const tabsDataWithDisabled = [
    {
        label: 'Tab1',
        value: 0
    },
    {
        label: 'Tab2',
        value: 1,
        disabled: true,
        disabledTooltip: {title: '禁用提示'}
    },
    {
        label: 'Tab3',
        value: 2
    }
];

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

return(
    <>
        <Tabs data={tabsDataWithDisabled} value={value} onChange={handleChange}/>
    </>
)
`;

export const tabsWithTip = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

const tabsData = [
    {
        label: 'Tab1',
        value: 0,
        showHelp: true,
        helpProps: {title: '提示1'}
    },
    {
        label: 'Tab2',
        value: 1,
        showHelp: true,
        helpProps: {title: '提示2'}
    },
    {
        label: 'Tab3',
        value: 2,
    }
];

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

return(
    <>
        <Tabs data={tabsData} value={value} onChange={handleChange} showToolTip/>
    </>
)
`;

export const centerTabs = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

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

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

return(
    <>
        <Tabs data={tabsData} value={value} onChange={handleChange} centered/>
    </>
)
`;

export const tabsWithEdit = `
import Tabs from '@para-ui/core/Tabs';

const [data, setData] = React.useState<any>([
    {
      label: 'Tab1',
      value: 0,
    },
    {
      label: 'Tab2',
      value: 1,
    },
    {
      label: 'Tab3',
      value: 2,
    },
    {
      label: 'Tab4',
      value: 3,
    },
    {
      label: 'Tab5',
      value: 4,
    },
    {
      label: 'Tab6',
      value: 5,
    },
    {
      label: 'Tab7',
      value: 6,
    },
    {
      label: 'Tab8',
      value: 7,
    },
  ]);
const [value, setValue] = React.useState<any>(0);

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

const handleEdit = (tab: any) => {
    let idx = data.findIndex((_: any) => _.value === tab.value);
    data.splice(idx, 1);
    setData([...data]);
    setValue(0);
};

const handleAdd = () => {
    data.push({
        label: 'New Tab',
        value: new Date().valueOf()
    });
    setData([...data]);
};

return(
    <>
        <Tabs data={data}
        value={value}
        editable
        showAdd
        onChange={handleChange}
        onEdit={handleEdit}
        onAdd={handleAdd}
        />
    </>
)
`;

export const tabsScrollable = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

const dataScroll = Array(10).fill(undefined).map((_: undefined, i) => ({label: \`Tabs\${i + 1}\`, value: i}));

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

return(
    <>
        <section style={{width: '500px'}}>
            <Tabs data={dataScroll} value={value} onChange={handleChange}/>
        </section>
    </>
)
`;

export const tabsPosition = `
import Tabs from '@para-ui/core/Tabs';
import RadioGroup from '@para-ui/core/RadioGroup';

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

const [place, setPlace] = React.useState<string>('left');

const onRadioChange = (val: string) => {
    setPlace(val);
};

return(
    <>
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
        <br/>
        <br/>
        <Tabs data={tabsData} tabPosition={place}/>
    </>
)
`;

export const cardTabs = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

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

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

return(
    <>
        <Tabs mode={'card'} data={tabsData} value={value} onChange={handleChange}/>
    </>
)
`;

export const trackTabs = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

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
const [data, setData] = React.useState<any>([
    {
      label: 'Tab1',
      value: 0,
    },
    {
      label: 'Tab2',
      value: 1,
    },
    {
      label: 'Tab3',
      value: 2,
    },
    {
      label: 'Tab4',
      value: 3,
    },
    {
      label: 'Tab5',
      value: 4,
    },
    {
      label: 'Tab6',
      value: 5,
    },
    {
      label: 'Tab7',
      value: 6,
    },
    {
      label: 'Tab8',
      value: 7,
    },
  ]);
const dataScroll = Array(10).fill(undefined).map((_: undefined, i) => ({label: \`Tabs\${i + 1}\`, value: i}));

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

const handleEdit = (tab: any) => {
    let idx = data.findIndex((_: any) => _.value === tab.value);
    data.splice(idx, 1);
    setData([...data]);
    setValue(0);
};

const handleAdd = () => {
    data.push({
        label: 'New Tab',
        value: new Date().valueOf()
    });
    setData([...data]);
};

return(
    <>
        <p style={{marginBottom: 20}}>轨道式页签</p>
        <Tabs mode={'track'} data={tabsData} value={value} onChange={handleChange} />
        <section style={{ width: '500px'}}>
        <p style={{marginBottom: 20, marginTop: 20}}>轨道式页签:带滚动</p>
        <Tabs mode={'track'} data={dataScroll} value={value} onChange={handleChange} />
        <p style={{marginBottom: 20, marginTop: 20}}>轨道式页签: 带滚动和新增</p>
        <Tabs mode={'track'} editable  onEdit={handleEdit} onAdd={handleAdd} data={data} value={value} onChange={handleChange} />
        </section>
    </>
)
`;

export const tabsContainer = `
import Tabs from '@para-ui/core/Tabs';

const [data, setData] = React.useState<any>([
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
]);

const handleEdit = (tab: any) => {
    let idx = data.findIndex((_: any) => _.value === tab.value);
    data.splice(idx, 1);
    setData([...data]);
};

const handleAdd = () => {
    data.push({
        label: 'New Tab',
        value: new Date().valueOf(),
        content: 'Content of New Tab'
    });
    setData([...data]);
};

return(
    <>
        <p>usage1</p>
        <Tabs mode={'card-container'} data={data} />
        <br/>
        <p>usage2</p>
        <Tabs type={'card-container'}>
            <Tabs.TabPane tab="Tab1" key="1">
                Content of Tab Pane 1
            </Tabs.TabPane>
            <Tabs.TabPane tab="Tab2" key="2">
                Content of Tab Pane 2
            </Tabs.TabPane>
            <Tabs.TabPane tab="Tab3" key="3">
                Content of Tab Pane 3
            </Tabs.TabPane>
        </Tabs>
        <br/>
        <p>新增和删除</p>
        <Tabs mode={'card-container'} data={data} editable onEdit={handleEdit} onAdd={handleAdd} />
    </>
)
`;

export const tabsRadio = `
import Tabs from '@para-ui/core/Tabs';

const handleTabsRadioChange = (radioValue: any) => {
    console.log('radioValue', radioValue);
};

const tabsData = [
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

return(
    <>
        <Tabs
        mode={'card-container'}
        data={tabsData}
        radio={true}
        defaultRadioValue={2}
        onRadioChange={handleTabsRadioChange}
        />
    </>
)
`;

export const tabsWithConfirm = `
import Tabs from '@para-ui/core/Tabs';

const [data, setData] = React.useState<any>([
    {
      label: 'Tab1',
      value: 0,
    },
    {
      label: 'Tab2',
      value: 1,
    },
    {
      label: 'Tab3',
      value: 2,
    },
    {
      label: 'Tab4',
      value: 3,
    },
    {
      label: 'Tab5',
      value: 4,
    },
    {
      label: 'Tab6',
      value: 5,
    },
    {
      label: 'Tab7',
      value: 6,
    },
    {
      label: 'Tab8',
      value: 7,
    },
  ]);

const handleEdit = (tab: any) => {
    let idx = data.findIndex((_: any) => _.value === tab.value);
    data.splice(idx, 1);
    setData([...data]);
};

const handleAdd = () => {
    data.push({
        label: 'New Tab',
        value: new Date().valueOf()
    });
    setData([...data]);
};

return(
    <>
        <Tabs data={data}
        editable
        onEdit={handleEdit}
        onAdd={handleAdd}
        showPopConfirm
        />
    </>
)
`;

export const tabsNewUsage = `
import Tabs from '@para-ui/core/Tabs';
const {TabPane} = Tabs;

const handleChange = (key: string) => {
    console.log(key);
};

return(
    <>
        <Tabs defaultActiveKey="2" onChange={handleChange}>
        <TabPane tab="Tab1" key="1">
            Content of Tab Pane 1
        </TabPane>
        <TabPane tab="Tab2" key="2">
            Content of Tab Pane 2
        </TabPane>
        <TabPane tab="Tab3" key="3">
            Content of Tab Pane 3
        </TabPane>
        </Tabs>
    </>
)
`;
