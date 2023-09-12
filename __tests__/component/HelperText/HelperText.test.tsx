import React, {useState} from 'react';
import {render, fireEvent, screen, act} from '@testing-library/react';
import HelperText from '../../../src/HelperText';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('HelperText Component', () => {
    it('HelperText correctly', () => {
        const Test = () => {
            return (
                <HelperText
                    helperText={'请输入'}
                />
            )
        }
        const {container} = render(<Test />);
        const label = screen.getByText('请输入');
        expect(label).toBeInTheDocument();
    });
    it('HelperText correctly', () => {
        const Test = () => {
            return (
                <HelperText
                    helperText={'请输入'}
                    error={true}
                />
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-helper-text-error`);
        expect(dom).toBeInTheDocument();
    });
    it('HelperText hideErrorDom', () => {
        const Test = () => {
            return (
                <>
                    <HelperText
                        helperText={'请输入'}
                        hideErrorDom={true}
                    />
                    <HelperText
                        helperText={'请输入'}
                        hideErrorDom={null}
                    />
                </>
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-helper-text-error`);
        expect(dom).not.toBeInTheDocument();
    });
});
