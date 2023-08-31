import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import SketchPicker, {ChromePicker, CompactPicker, SwatchesPicker} from '../../../src/ColorPicker';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('ColorPick Component', () => {
    test('should render SketchPicker', () => {
        render(<SketchPicker/>);
        const picker = document.querySelector(`.${$prefixCls}-sketch-picker`);
        expect(picker).toBeInTheDocument();
    });
    test('should render ChromePicker', () => {
        render(<ChromePicker/>);
        const picker = document.querySelector(`.${$prefixCls}-chrome-picker`);
        expect(picker).toBeInTheDocument();
    });
    test('should render CompactPicker', () => {
        render(<CompactPicker/>);
        const picker = document.querySelector(`.${$prefixCls}-compact-picker`);
        expect(picker).toBeInTheDocument();
    });
    test('should render SwatchesPicker', () => {
        render(<SwatchesPicker/>);
        const picker = document.querySelector(`.${$prefixCls}-swatches-picker`);
        expect(picker).toBeInTheDocument();
    });
    
    test('should trigger onChange event', async () => {
        const onChange = jest.fn();
        render(<SketchPicker onChange={onChange}/>);
        const el = screen.getByTitle('#FFFFFF');
        fireEvent.click(el);
        await waitFor(() => {
            expect(onChange).toBeCalled();
        });
    });
    
    test('should trigger onClear event', async () => {
        const onClear = jest.fn();
        render(<SketchPicker clear onClear={onClear}/>);
        const fff = screen.getByTitle('#FFFFFF');
        fireEvent.click(fff);
        const el =document.querySelector(`.square`)!;
        fireEvent.click(el);
        await waitFor(() => {
            expect(onClear).toBeCalled();
        });
    });
});
