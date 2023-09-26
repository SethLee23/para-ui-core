/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const iconTimeLine = `
import Timeline from '@para-ui/core/Timeline';
import Complete from '@para-ui/icons/CheckCircleF';

const data = [
    {
        dotIcon: <Complete/>,
        content: Date(),
    },
    {
        dotIcon: <Complete/>,
        content: Date(),
    },
    {
        dotIcon: <Complete/>,
        content: Date()
    }
];

<Timeline data={data}/>
`;

export const numTimeLine = `
import Timeline from '@para-ui/core/Timeline';

const data = [
    {
        content: Date(),
    },
    {
        content: Date()
    },
    {
        content: Date(),
    }
];
<p>usage1</p>
<Timeline data={data}/>
<br/>
<br/>
<p>usage2</p>
<Timeline>
    <Timeline.Item>Create a services site 2015-09-01</Timeline.Item>
    <Timeline.Item>Solve initial network problems 2015-09-01</Timeline.Item>
    <Timeline.Item>Technical testing 2015-09-01</Timeline.Item>
</Timeline>
`;

export const alternateTimeline = `
import Timeline from '@para-ui/core/Timeline';

const data = [
    {
        content: Date(),
    },
    {
        content: Date()
    },
    {
        content: Date(),
    }
];

<Timeline data={data} align={'alternate'}/>
`;

export const doubleTimeline = `
import Timeline from '@para-ui/core/Timeline';

const dableData = [
    {
        label:Date(),
        content: Date(),
    },
    {
        label:Date(),
        content: Date()
    },
    {
        label:Date(),
        content: Date(),
    }
]

<Timeline data={dableData} align={'double'}/>

`

export const alignTimeline = `
import Timeline from '@para-ui/core/Timeline';

const data = [
    {
        content: Date(),
    },
    {
        content: Date()
    },
    {
        content: Date(),
    }
];

<Timeline data={data} align={'right'}/>
`;


