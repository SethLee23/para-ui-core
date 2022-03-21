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

<Tabs data={tabsData} value={value} onChange={handleChange}/>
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
        disabled: true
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

<Tabs data={tabsDataWithDisabled} value={value} onChange={handleChange}/>
`;

export const tabsWithTip = `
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

<Tabs data={tabsData} value={value} onChange={handleChange} showToolTip/>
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

<Tabs data={tabsData} value={value} onChange={handleChange} centered/>
`;

export const tabsWithEdit = `
import Tabs from '@para-ui/core/Tabs';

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
    }
]);
const [value, setValue] = React.useState<any>(0);

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

const handleEdit = (tab: any) => {
    let idx = data.findIndex((_: any) => _.key === tab.key);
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

<Tabs data={data}
      value={value}
      editable
      showAdd
      showPopConfirm
      onChange={handleChange}
      onEdit={handleEdit}
      onAdd={handleAdd}
/>
`;

export const tabsScrollable = `
import Tabs from '@para-ui/core/Tabs';

const [value, setValue] = React.useState<any>(0);

const dataScroll = Array(10).fill(undefined).map((_: undefined, i) => ({label: \`Tabs\${i + 1}\`, value: i}));

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

<section style={{width: '500px'}}>
    <Tabs data={dataScroll} value={value} onChange={handleChange} variant={'scrollable'}/>
</section>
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

<Tabs mode={'card'} data={tabsData} value={value} onChange={handleChange}/>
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

const handleChange = (value: any, selectItem: any): void => {
    setValue(value);
    console.log('::::onchange', value, selectItem);
};

<Tabs mode={'track'} data={tabsData} value={value} onChange={handleChange}/>
`;


