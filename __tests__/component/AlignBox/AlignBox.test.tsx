import React from 'react';
import {render} from '@testing-library/react';
import AlignBox from "../../../src/AlignBox";
import Help from "../../../src/Help";
import Tag from "../../../src/Tag";
import Application from "@para-ui/icons/Application";
import FeiShu from "@para-ui/icons/FeiShu";
import {$prefixCls} from "../../../src/GlobalContext/constant";

describe('AlignBox Component', () => {
    it('renders vertical', () => {
        const Test = () => {
            return (
                <AlignBox className={'demo'} style={{}}>
                    <Application/>
                    <span>居中对齐</span>
                    <Help title={'帮助提示'}/>
                    <span>居中对齐</span>
                    <Help title={"帮助提示"} placement={"right"}>
                        <FeiShu />
                    </Help>
                    <Tag marginRight="8px">Tag</Tag>
                    <Tag size="small" marginRight="8px">Tag</Tag>
                    <Tag type='outline' marginRight="8px">Tag</Tag>
                    <Tag type='outline' size='small'>Tag</Tag>
                </AlignBox>
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-align-box-vertical`);
        expect(dom).toBeInTheDocument();
    });
    it('renders flex', () => {
        const Test = () => {
            return (
                <AlignBox alignType={"flex"}>
                    <Application/>
                    <span>居中对齐</span>
                    <Help title={'帮助提示'}/>
                    <span>居中对齐</span>
                    <Help title={"帮助提示"} placement={"right"}>
                        <FeiShu />
                    </Help>
                    <Tag marginRight="8px">Tag</Tag>
                    <Tag size="small" marginRight="8px">Tag</Tag>
                    <Tag type='outline' marginRight="8px">Tag</Tag>
                    <Tag type='outline' size='small'>Tag</Tag>
                </AlignBox>
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-align-box-flex`);
        expect(dom).toBeInTheDocument();
    });
});
