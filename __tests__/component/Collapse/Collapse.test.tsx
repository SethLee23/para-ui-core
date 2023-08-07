import React from 'react';
import {render, fireEvent, act} from '@testing-library/react';
import Collapse from "../../../src/Collapse";
import {$prefixCls} from '../../../src/GlobalContext/constant';

const {Panel} = Collapse;

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`;

describe('Collapse Component', () => {
    it('Collapse correctly', () => {
        const {container} = render(
            <Collapse defaultActiveKey={['1']}>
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
        );
        const firstPanel = container.querySelector('.component-collapse-item')
        const flag = firstPanel!.classList.contains('component-collapse-item-active');
        expect(flag).toBe(true);
    })
    it('Accordion, only open one tab at a time.', () => {
        let activeKey: string | string[] = '';
        const Test = () => {
            const [useActiveKey, setActiveKey] = React.useState<string | string[]>()

            const changeVal = (val: string | string[]) => {
                activeKey = val;
                setActiveKey(val)
            }

            return (
                <Collapse accordion activeKey={useActiveKey} onChange={changeVal}>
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
            )
        }

        act(() => {
            const {container} = render(<Test />);
            const firstPanel = container.querySelectorAll('.component-collapse-header')
            fireEvent.click(firstPanel[0]!);
            expect(activeKey).toBe('1');
            fireEvent.click(firstPanel[1]!);
            expect(activeKey).toBe('2');
        })
    })
    it('Hide Arrows ', () => {
        const {container} = render(
            <Collapse>
                <Panel header="This is panel header with arrow icon" key="1">
                    <p>{text}</p>
                </Panel>
                <Panel showArrow={false} header="This is panel header with no arrow icon" key="2">
                    <p>{text}</p>
                </Panel>
            </Collapse>
        )
        const firstPanel = container.querySelector('.collapse-panel-no-arrow')
        expect(firstPanel).toBeInTheDocument();
    });
    it('icon location', () => {
        const {container} = render(
            <Collapse expandIconPosition={'right'}>
                <Panel header="This is panel header with arrow icon" key="1">
                    <p>{text}</p>
                </Panel>
                <Panel header="This is panel header with no arrow icon" key="2" extra={<span>extra</span>}>
                    <p>{text}</p>
                </Panel>
            </Collapse>
        )
        const firstPanel = container.querySelector('.component-collapse-extra');
        expect(firstPanel).toBeInTheDocument();
        const collapseBox = container.querySelector('.component-collapse');
        const collapseClass = collapseBox!.classList.contains(`${$prefixCls}-collapse-svg-right`);
        expect(collapseClass).toBe(true);
    })
    it('disabled', () => {
        const {container} = render(
            <>
                <Collapse collapsible="header" defaultActiveKey={['1']} className={'test1'}>
                    <Panel header="This panel can only be collapsed by clicking text" key="1" disabled={true}>
                        <p>{text}</p>
                    </Panel>
                    <Panel header="This panel can only be collapsed by clicking text" key="2" collapsible="disabled">
                        <p>{text}</p>
                    </Panel>
                </Collapse>
                <Collapse collapsible="disabled" className={'test2'}>
                    <Panel header="This panel can't be collapsed" key="1">
                        <p>{text}</p>
                    </Panel>
                </Collapse>
            </>
        )
        const test1Collapse = container.querySelector('.test1');
        const test2Collapse = container.querySelector('.test2');
        expect(test1Collapse!.querySelector('.component-collapse-item-disabled')).toBeInTheDocument();
        expect(test2Collapse!.querySelector('.component-collapse-item-disabled')).toBeInTheDocument();
    })
})
