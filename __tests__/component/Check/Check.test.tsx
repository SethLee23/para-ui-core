import React, {useState} from 'react';
import {render, fireEvent} from '@testing-library/react';
import Checkbox from '../../../src/Checkbox';
import {$prefixCls} from '../../../src/GlobalContext/constant';

describe('Checkbox Component', () => {
    it('Checkbox correctly', () => {
        const Test = () => {
            return (
                <Checkbox label={'默认'} className={'demo'} defaultChecked={true} />
            )
        }
        const {container} = render(<Test />);
        const label = container.querySelector(`.checkbox-label`);
        expect(label).toHaveTextContent('默认');
    });
    it('Checkbox checked', () => {
        const Test = () => {
            return (
                <Checkbox label={'默认'} checked={true} />
            )
        }
        render(<Test />);
        const check = document.querySelector(`.${$prefixCls}-checkbox-checked`);
        expect(!!check).toBe(true);
    });
    it('Checkbox indeterminate', () => {
        const Test = () => {
            return (
                <Checkbox label={'默认'} indeterminate={true} />
            )
        }
        const {container} = render(<Test />);
        const check = document.querySelector(`.${$prefixCls}-checkbox-indeterminate`);
        expect(!!check).toBe(true);
        const checkbox = container.querySelector(`.${$prefixCls}-checkbox`);
        fireEvent.click(checkbox!);
    });
    it('Checkbox disabled', () => {
        const Test = () => {
            return (
                <Checkbox label={'默认'} disabled={true} disabledTooltip={{title: '禁用提示'}} />
            )
        }
        const {container} = render(<Test />);
        const disabled = document.querySelector(`.${$prefixCls}-checkbox-disabled`);
        expect(!!disabled).toBe(true);
        const checkbox = container.querySelector(`.${$prefixCls}-checkbox`);
        fireEvent.click(checkbox!);
    })
    it('Checkbox disabled checked', () => {
        const Test = () => {
            return (
                <Checkbox label={'默认'} disabled={true} checked={true} />
            )
        }
        const {container} = render(<Test />);
        const disabled = document.querySelector(`.${$prefixCls}-checkbox-disabled`);
        expect(!!disabled).toBe(true);
        const check = document.querySelector(`.${$prefixCls}-checkbox-checked`);
        expect(!!check).toBe(true);
    })
    it('Checkbox disabled indeterminate', () => {
        const Test = () => {
            return (
                <Checkbox label={'默认'} indeterminate={true} disabled={true} />
            )
        }
        render(<Test />);
        const disabled = document.querySelector(`.${$prefixCls}-checkbox-disabled`);
        expect(!!disabled).toBe(true);
        const check = document.querySelector(`.${$prefixCls}-checkbox-indeterminate`);
        expect(!!check).toBe(true);
    });
    it('Checkbox help', () => {
        const Test = () => {
            return (
                <Checkbox label={'默认'}
                    labelTooltip={{
                        tooltip: '帮助提示',
                        className: 'help',
                        tooltipType: "icon",
                        helpClassName: 'help-popover'
                    }} />
            )
        }
        render(<Test />);
        const help = document.querySelector(`.${$prefixCls}-help`);
        expect(!!help).toBe(true);
    });
    it('Checkbox onChange', () => {
        let val: boolean = false;
        const Test = () => {
            const [checkedCom, setCheckedCom] = useState<boolean>(false); // 复选框状态
            return (
                <Checkbox
                    label={'默认'}
                    checked={checkedCom}
                    onChange={(e, checked: boolean) => {
                        val = checked;
                        setCheckedCom(checked);
                    }}
                />
            )
        }
        const {container} = render(<Test />);
        const check = container.querySelector(`.${$prefixCls}-checkbox`);
        fireEvent.click(check!);
        expect(val).toBe(true);
    })
});
