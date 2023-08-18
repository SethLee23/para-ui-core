import React, {useState} from 'react';
import {render, screen, fireEvent, act} from '@testing-library/react';
import TextField from '../../../src/TextField';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('TextField Component', () => {
    it('TextField correctly', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                />
            )
        }
        render(<Test />);
        const labelDom = screen.getByText('输入框');
        expect(!!labelDom).toBe(true);
        const placeholderDom = screen.getByText('请输入用户名');
        expect(!!placeholderDom).toBe(true);
    })
    it('TextField required', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
    })
    it('TextField disabled', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    required={true}
                />
            )
        }
        const {container} = render(<Test />);
        const requiredDom = container.querySelector('.label-required');
        expect(requiredDom).toBeInTheDocument();
    })
    it('TextField error', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    disabled={true}
                    error={true}
                    helperText={'请输入'}
                />
            )
        }
        const {container} = render(<Test />);
        const errorDom = container.querySelector(`.${$prefixCls}-text-field-error`);
        expect(errorDom).toBeInTheDocument();
    })
    it('TextField help', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    labelTooltip={{
                        tooltip: '帮助提示'
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const helpDom = container.querySelector(`.${$prefixCls}-help`);
        expect(helpDom).toBeInTheDocument();
    })
    it('TextField password', () => {
        const Test = () => {
            return (
                <TextField
                    label="输入框"
                    placeholder="请输入用户名"
                    type={"password"}
                    autoComplete={'new-password'}
                />
            )
        }
        const {container} = render(<Test />);

    })
});
