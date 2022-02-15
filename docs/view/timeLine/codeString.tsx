/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const iconTimeLine = `
import Timeline from '@para-ui/core/Timeline';
import Complete from '@para-ui/icons/CheckCircleF';

const iconData = [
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

<Timeline data={iconData}/>
`;

export const numTimeLine = `
import Timeline from '@para-ui/core/Timeline';

const numData = [
    {
        content: 'one',
    },
    {
        content: 'two'
    },
    {
        content: 'three',
        disabled: true
    }
];

<Timeline data={numData}/>
`;

export const alternateTimeline = `
import Timeline from '@para-ui/core/Timeline';

const data = [
    {
        content: 'one',
    },
    {
        content: 'two'
    },
    {
        content: 'three',
        disabled: true
    }
];

<Timeline data={data} align={'alternate'}/>
`;

export const alignTimeline = `
import Timeline from '@para-ui/core/Timeline';

const data = [
    {
        content: 'one',
    },
    {
        content: 'two'
    },
    {
        content: 'three',
        disabled: true
    }
];

<Timeline data={data} align={'right'}/>
`;


