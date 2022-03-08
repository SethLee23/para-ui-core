import React, {FunctionComponent, useState} from 'react';
import CodeBox from '../../components/codeBox';
import Collapse from 'src/Collapse';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import AdvancedSet from "@para-ui/icons/AdvancedSet";
import {
    basicCollapse,
    accordionCollapse,
    nestCollapse,
    arrowCollapse,
    posCollapse,
    disabledCollapse
} from './codeString';
import apiData, {apiDataPanel} from './api';
import './index.scss';

const {Panel} = Collapse;

const ParaCollapse: FunctionComponent = () => {
    const [expandIconPosition, setExpandIconPosition] = useState<any>('left')

    const callback = (key: any) => {
        console.log(key);
    }

    const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`;

    const genExtra = () => (
        <AdvancedSet
            onClick={(event: any) => {
                // If you don't want click extra trigger collapse, you can prevent this:
                event.stopPropagation();
            }}
        />
    );

    const clickBtn = (type: any) => () => {
        setExpandIconPosition(type)
    }

    return (
        <div className={'paraui-collapse-demo'}>
            <Title name={'折叠面板'}>代码演示</Title>
            <CodeBox
                code={basicCollapse}
                title={'折叠面板'}
                description={'可以同时展开多个面板，这个例子默认展开了第一个。'}
            >
                <Collapse defaultActiveKey={['1']} onChange={callback}>
                    <Panel header="This is panel header 1" key="1">
                        <p>{text}</p>
                    </Panel>
                    <Panel header="This is panel header 2" key="2">
                        <p>{text}</p>
                    </Panel>
                    <Panel header="This is panel header 3" key="3">
                        <p>{text}</p>
                    </Panel>
                </Collapse>
            </CodeBox>
            <CodeBox
                code={accordionCollapse}
                title={'手风琴'}
                description={'手风琴，每次只打开一个 tab。'}
            >
                <Collapse accordion>
                    <Panel header="This is panel header 1" key="1">
                        <p>{text}</p>
                    </Panel>
                    <Panel header="This is panel header 2" key="2">
                        <p>{text}</p>
                    </Panel>
                    <Panel header="This is panel header 3" key="3">
                        <p>{text}</p>
                    </Panel>
                </Collapse>
            </CodeBox>
            <CodeBox
                code={nestCollapse}
                title={'面板嵌套'}
                description={'嵌套折叠面板。'}
            >
                <Collapse onChange={callback}>
                    <Panel header="This is panel header 1" key="1">
                        <Collapse defaultActiveKey="1">
                            <Panel header="This is panel nest panel" key="1">
                                <p>{text}</p>
                            </Panel>
                        </Collapse>
                    </Panel>
                    <Panel header="This is panel header 2" key="2">
                        <p>{text}</p>
                    </Panel>
                    <Panel header="This is panel header 3" key="3">
                        <p>{text}</p>
                    </Panel>
                </Collapse>
            </CodeBox>
            <CodeBox
                code={arrowCollapse}
                title={'隐藏箭头'}
                description={'你可以通过 showArrow={false} 隐藏 CollapsePanel 组件的箭头图标。'}
            >
                <Collapse defaultActiveKey={['1']} onChange={callback}>
                    <Panel header="This is panel header with arrow icon" key="1">
                        <p>{text}</p>
                    </Panel>
                    <Panel showArrow={false} header="This is panel header with no arrow icon" key="2">
                        <p>{text}</p>
                    </Panel>
                </Collapse>
            </CodeBox>
            <CodeBox
                code={posCollapse}
                title={'图标位置'}
                description={'图标位置。'}
            >
                <Collapse
                    defaultActiveKey={['1']}
                    onChange={callback}
                    expandIconPosition={expandIconPosition}
                >
                    <Panel header="This is panel header 1" key="1" extra={genExtra()}>
                        <div>{text}</div>
                    </Panel>
                    <Panel header="This is panel header 2" key="2" extra={genExtra()}>
                        <div>{text}</div>
                    </Panel>
                    <Panel header="This is panel header 3" key="3" extra={genExtra()}>
                        <div>{text}</div>
                    </Panel>
                </Collapse>
                <br />
                <div>
                    <Button onClick={clickBtn('left')} variant={"outlined"} style={{marginRight: '10px'}}>left</Button>
                    <Button onClick={clickBtn('right')} variant={"outlined"}>right</Button>
                </div>
            </CodeBox>
            <CodeBox
                code={disabledCollapse}
                title={'禁用'}
                description={'禁用。'}
            >
                <Collapse collapsible="header" defaultActiveKey={['1']}>
                    <Panel header="This panel can only be collapsed by clicking text" key="1">
                        <p>{text}</p>
                    </Panel>
                    <Panel header="This panel can only be collapsed by clicking text" key="2" collapsible="disabled">
                        <p>{text}</p>
                    </Panel>
                </Collapse>
                <br />
                <Collapse collapsible="disabled">
                    <Panel header="This panel can't be collapsed" key="1">
                        <p>{text}</p>
                    </Panel>
                </Collapse>
            </CodeBox>
            <APITable data={apiData} subTitle={'Collapse'}/>
            <APITable data={apiDataPanel} showApi={false} subTitle={'Collapse.Panel'}/>
        </div>
    );
};

export default ParaCollapse;
