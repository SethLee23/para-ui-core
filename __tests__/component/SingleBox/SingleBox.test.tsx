import React, {useState} from 'react';
import {render, fireEvent, screen, act} from '@testing-library/react';
import SingleBox from '../../../src/SingleBox';
import {$prefixCls} from '../../../src/GlobalContext/constant';
import {sleep} from "../../utils";

describe('SingleBox Component', () => {
    it('SingleBox correctly', () => {
        const Test = () => {
            return (
                <SingleBox
                    label={'单值框'}
                />
            )
        }
        const {container} = render(<Test />);
        const label = screen.getByText('单值框');
        expect(label).toBeInTheDocument();
    });
    it('SingleBox required', () => {
        const Test = () => {
            return (
                <SingleBox
                    label={'单值框'}
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
    });
    it('SingleBox help', () => {
        const Test = () => {
            return (
                <SingleBox
                    label={'单值框'}
                    labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
                />
            )
        }
        const {container} = render(<Test />);
        const helpDom = container.querySelector(`.${$prefixCls}-help`);
        expect(helpDom).toBeInTheDocument();
    });
    it('SingleBox error', () => {
        const Test = () => {
            return (
                <div>
                    <SingleBox
                        label={'单值框'}
                        helperText={'请输入'}
                        className={'error'}
                    />
                    <SingleBox
                        label={'单值框(指定错误)'}
                        helperText={['请输入']}
                        defaultValue={['']}
                        className={'error-obj'}
                    />
                </div>
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.error .${$prefixCls}-helper-text`);
        expect(errorDom).toBeInTheDocument();
        const errorDom1 = container.querySelector(`.error-obj .${$prefixCls}-helper-text`);
        expect(errorDom1).toBeInTheDocument();
    });
    it('SingleBox disabled', () => {
        const Test = () => {
            return (
                <SingleBox
                    label={'单值框'}
                    disabled={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = document.querySelector(`.${$prefixCls}-single-box-disabled`)!;
        expect(dom).toBeInTheDocument();
    });
});
