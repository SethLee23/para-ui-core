import React from 'react';
import {render, screen} from '@testing-library/react';
import Badge from '../../../src/Badge';
import {$prefixCls} from "../../../src/GlobalContext/constant";

describe('Badge Component', () => {
    it('Badge dot', () => {
        const Test = () => {
            return (
                <Badge backgroundColor={'red'} color={'white'} className={'demo-badge'} offset={[0, 0]}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'rgba(46,101,230,0.1)',
                        borderRadius: '4px'
                    }}></div>
                </Badge>
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-badge-dot`);
        expect(dom).toBeInTheDocument();
    });
    it('Badge null', () => {
        const Test = () => {
            return (
                <Badge backgroundColor={'red'} color={'white'} className={'demo-badge'} sign={null}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'rgba(46,101,230,0.1)',
                        borderRadius: '4px'
                    }}></div>
                </Badge>
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-badge-null`);
        expect(dom).toBeInTheDocument();
    });
    it('Badge number', () => {
        const Test = () => {
            return (
                <Badge sign={9}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'rgba(46,101,230,0.1)',
                        borderRadius: '4px'
                    }}></div>
                </Badge>
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-badge-number`);
        expect(dom).toBeInTheDocument();
    });
    it('Badge number+', () => {
        const Test = () => {
            return (
                <Badge sign={1000}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'rgba(46,101,230,0.1)',
                        borderRadius: '4px'
                    }}></div>
                </Badge>
            )
        }
        render(<Test />);
        const num = screen.getByText('999+');
        expect(!!num).toBe(true);
    });
    it('Badge text', () => {
        const Test = () => {
            return (
                <Badge sign={'NEW'}>
                    <div style={{
                        width: '32px',
                        height: '32px',
                        background: 'rgba(46,101,230,0.1)',
                        borderRadius: '4px'
                    }}></div>
                </Badge>
            )
        }
        const {container} = render(<Test />);
        const dom = container.querySelector(`.${$prefixCls}-badge-text`);
        expect(dom).toBeInTheDocument();
    });
});
