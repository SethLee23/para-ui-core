export const basicCollapse = `
import Collapse from '@para-ui/core/Collapse';
const {Panel} = Collapse;

const callback = (key: any) => {
    console.log(key);
}

const text = \`
A dog is a type of domesticated animal.
Known for its loyalty and faithfulness,
it can be found as a welcome guest in many households across the world.
\`;



return (
    <>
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
    </>
)
`
export const accordionCollapse = `
import Collapse from '@para-ui/core/Collapse';
const {Panel} = Collapse;

const text = \`
A dog is a type of domesticated animal.
Known for its loyalty and faithfulness,
it can be found as a welcome guest in many households across the world.
\`;

return (
    <>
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
    </>
)
`
export const nestCollapse = `
import Collapse from '@para-ui/core/Collapse';
const {Panel} = Collapse;

const callback = (key: any) => {
    console.log(key);
}

const text = \`
A dog is a type of domesticated animal.
Known for its loyalty and faithfulness,
it can be found as a welcome guest in many households across the world.
\`;

return (
    <>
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
    </>
)
`
export const arrowCollapse = `
import Collapse from '@para-ui/core/Collapse';
const {Panel} = Collapse;

const callback = (key: any) => {
    console.log(key);
}

const text = \`
A dog is a type of domesticated animal.
Known for its loyalty and faithfulness,
it can be found as a welcome guest in many households across the world.
\`;

return (
    <>
        <Collapse defaultActiveKey={['1']} onChange={callback}>
            <Panel header="This is panel header with arrow icon" key="1">
                <p>{text}</p>
            </Panel>
            <Panel showArrow={false} header="This is panel header with no arrow icon" key="2">
                <p>{text}</p>
            </Panel>
        </Collapse>
    </>
)
`
export const posCollapse = `
import Collapse from '@para-ui/core/Collapse';
const {Panel} = Collapse;

const [expandIconPosition, setExpandIconPosition] = useState<any>('left')

const callback = (key: any) => {
    console.log(key);
}

const text = \`
A dog is a type of domesticated animal.
Known for its loyalty and faithfulness,
it can be found as a welcome guest in many households across the world.
\`;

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

return(
    <>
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
    </>
)`
export const disabledCollapse = `
import Collapse from '@para-ui/core/Collapse';
const {Panel} = Collapse;

const text = \`
A dog is a type of domesticated animal.
Known for its loyalty and faithfulness,
it can be found as a welcome guest in many households across the world.
\`;

return (
    <>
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
    </>
    )
`
