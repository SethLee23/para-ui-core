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

return(
  <>
    <Timeline data={data}/>
  </>
)
`;

export const TimeLineCollapse = `
import Timeline from '@para-ui/core/Timeline';
import Complete from '@para-ui/icons/CheckCircleF';
import Collapse from "src/Collapse";

const { Panel } = Collapse;

const collapseData = [
    {
      label: Date(),
      content: (
        <Collapse className={'time-collapse'}>
          <Panel header={<span style={{zIndex:'1'}}>这是标题</span>} key="1">
          {'这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容'}
          </Panel>
        </Collapse>
      ),
    },
    {
      label: Date(),
      content: (
        <Collapse className={'time-collapse'}>
          <Panel header={<span style={{zIndex:'1'}}>这是标题</span>} key="1">
          {'这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容'}
          </Panel>
        </Collapse>
      ),
    },
    {
      label: Date(),
      content: (
        <Collapse className={'time-collapse'}>
          <Panel header={<span style={{zIndex:'1'}}>这是标题</span>} key="1">
          {'这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容这是一段内容'}
          </Panel>
        </Collapse>
      ),
    },
  ];

  return(
    <>
      <Timeline data={collapseData}/>
    </>
  )
`

export const customTimeLine = `
import Timeline from '@para-ui/core/Timeline';
const customData = [
    {
      dotIcon: <CheckCircleF />,
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
    {
      dotIcon: <CheckCircleF />,
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
    {
      dotIcon: <CheckCircleF />,
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
  ];
  return(
    <>
      <Timeline reverse data={customData}/>
    </>
  )
`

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

return(
  <>
    <Timeline reverse data={data} pendingDot={<>33333</>} />
  </>
)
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

return(
  <>
    <Timeline data={data} align={'alternate'}/>
  </>
)
`;

export const doubleTimeline = `
import Timeline from '@para-ui/core/Timeline';

const dableData = [
    {
      label: Date(),
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
    {
      label: Date(),
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
    {
      label: Date(),
      content: (
        <div className="custom-div">
          <span>这是标题</span>
          <span>这是一段内容介绍</span>
          <span>{Date()}</span>
        </div>
      ),
    },
  ];

  return(
    <>
      <Timeline data={dableData} align={'double'}/>
    </>
  )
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

return(
  <>
    <Timeline data={data} align={'right'}/>
  </>
)
`;


