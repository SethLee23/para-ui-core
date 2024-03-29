import React, {useState} from 'react';
import {render, fireEvent} from '@testing-library/react';
import Descriptions, {DescriptionsListProps} from '../../../src/Descriptions';
import {$prefixCls} from "../../../src/GlobalContext/constant";

describe('Descriptions Component', () => {
    it('renders correctly', () => {
        const Test = () => {
            const [list] = useState<DescriptionsListProps[]>([
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段',
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段',
                }
            ]);
            const [list1] = useState<DescriptionsListProps[]>([
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段内容内容文字段内容内容文字段内容内容文字段内容内容文字段',
                    column: 2
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段内容内容文字段内容内容文字段内容内容文字段内容内容文字段',
                    column: 2
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段内容内容文字段内容内容文字段内容内容文字段内容内容文字段',
                    column: 2
                }
            ]);
            const [list2] = useState<DescriptionsListProps[]>([
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                }
            ]);
            const [list3] = useState<DescriptionsListProps[]>([
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段',
                    column: 4
                }
            ]);
            return (
                <>
                    <Descriptions title="标题文本" list={list} style={{maxWidth: '1080px'}} />
                    <br />
                    <br />
                    <Descriptions title="标题文本" list={list1} style={{maxWidth: '1080px'}} />
                    <br />
                    <br />
                    <Descriptions title="标题文本" list={list2} border={true} style={{maxWidth: '1080px'}} />
                    <br />
                    <br />
                    <br />
                    <Descriptions title="标题文本" list={list3} layout={'vertical'} border={true}
                        style={{maxWidth: '1080px'}} />
                </>
            )
        }
        const {container} = render(<Test />);
        const box = container.querySelector(`.${$prefixCls}-descriptions-horizontal`);
        expect(box).toBeInTheDocument();
        const boxBorder = container.querySelector(`.${$prefixCls}-descriptions-border`);
        expect(boxBorder).toBeInTheDocument();
    });
    it('collapse', () => {
        let bol = false;
        const Test = () => {
            const [list] = useState<DescriptionsListProps[]>([
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段',
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段'
                },
                {
                    label: '标题文字',
                    content: '内容内容文字段',
                }
            ]);

            const onCollapse = (flag: boolean) => {
                bol = flag;
            }

            return (
                <Descriptions title="标题文本" list={list} style={{maxWidth: '1080px'}} collapse={true}
                    onCollapse={onCollapse} />
            )
        }
        const {container} = render(<Test />);
        const box = container.querySelector(`.${$prefixCls}-descriptions`);
        expect(box).toBeInTheDocument();
        const button = container.querySelector('button')!;
        fireEvent.click(button);
        expect(bol).toBe(true);
        fireEvent.click(button);
        expect(bol).toBe(false);
    });
});
