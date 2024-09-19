import React, { ReactNode } from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import ToggleButton, { ToggleButtonGroup } from '../../../src/ToggleButton';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';
import SearchIcon from '@para-ui/icons/Search';
import Off from '@para-ui/icons/Off';
import Delete from '@para-ui/icons/Delete';

const prefixCls = `${$prefixCls}-toggle-button`;

const toggleButtonData = [
    {
        value: '1',
        label: '按钮名称1',
        icon: <Delete />
    },
    {
        value: '2',
        label: '按钮名称2',
        disabled: true,
        toolTipTitle: 'disabled',
        icon: <SearchIcon />
    },
    {
        value: '3',
        label: '按钮名称3',
        icon: <Off />
    }
];

describe('ToggleButton Component', () => {
    test('should render Anchor correctly', () => {
        const { getByText } = render(<ToggleButton>Test ToggleButton</ToggleButton>);
        expect(getByText('Test ToggleButton')).toBeInTheDocument();
    });

    test('should render icon button correctly with tooltip', async () => {
        const { getByText } = render(<ToggleButton toolTipTitle={'ToggleButton ToolTip'}>ToggleButton</ToggleButton>);
        const button = screen.getByRole('button');
        fireEvent.mouseOver(button);
        await waitFor(() => {
            const tooltip = getByText('ToggleButton ToolTip');
            expect(tooltip).toBeInTheDocument();
        });
    });
});

const Test = (props: any) => {
    const [value, setValue] = React.useState([]);
    const handleChange = (evt: React.MouseEvent, value: any) => {
        setValue(value);
    };
    return (
        <ToggleButtonGroup
            data={toggleButtonData}
            value={value}
            onChange={handleChange}
            {...props}
        />
    );
};

describe('ToggleButtonGroup Component', () => {
    test('should render Anchor correctly', () => {
        const { getByText } = render(<ToggleButtonGroup data={toggleButtonData} />);
        expect(getByText('按钮名称2')).toBeInTheDocument();
    });

    test('props function', () => {
        render(<Test />);
        const btnDom = document.querySelectorAll(`.${$prefixCls}-togglebutton-group button`);
        expect(btnDom[1]).toHaveClass(`${prefixCls}-disabled`);
        fireEvent.click(btnDom[0]);
        expect(btnDom[0]).toHaveClass(`${prefixCls}-selected`);
        fireEvent.click(btnDom[2]);
        expect(btnDom[2]).toHaveClass(`${prefixCls}-selected`);
        fireEvent.click(btnDom[2]);
        expect(btnDom[2]).not.toHaveClass(`${prefixCls}-selected`);
    });

    test('props exclusive & text', () => {
        render(
            <Test
                // exclusive={true}
                type="text"
            />
        );
        const btnDom = document.querySelectorAll(`.${$prefixCls}-togglebutton-group button`);
        fireEvent.click(btnDom[0]);
        expect(btnDom[0]).toHaveClass(`${prefixCls}-selected`);
        fireEvent.click(btnDom[2]);
        expect(btnDom[0]).not.toHaveClass(`${prefixCls}-selected`);
        expect(btnDom[2]).toHaveClass(`${prefixCls}-selected`);
    });

    test('props  toggleable', () => {
        render(
            <Test
                exclusive={true}
                toggleable={false}
            />
        );
        const btnDom = document.querySelectorAll(`.${$prefixCls}-togglebutton-group button`);
        fireEvent.click(btnDom[0]);
        expect(btnDom[0]).toHaveClass(`${prefixCls}-selected`);
        fireEvent.click(btnDom[0]);
        expect(btnDom[0]).toHaveClass(`${prefixCls}-selected`);
    });
});
