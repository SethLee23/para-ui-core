/**
 * @author lisq
 * @date 2023/7/31 14:57
 * @description 当前页面简介
 */
import React from "react";
import {render, fireEvent, getByText, screen, waitFor} from '@testing-library/react';
import Modal, {ModalProps} from '../../../src/Modal';
import {$prefixCls} from "../../../src/GlobalContext/constant";

const prefixCls = `${$prefixCls}-modal`;


describe('Modal', () => {
    let defaultProps: ModalProps;

    beforeEach(() => {
        jest.useFakeTimers();
        defaultProps = {
            open: false,
            visible: false,
            closeIcon: null,
            centered: true,
            focusTriggerAfterClose: true,
            title: 'title',
            footer: null,
            showActions: true,
            actions: null,
            header: null,
            hideHeader: false,
            showCancel: true,
            maskClosable: false,
            disableBackdropClick: true,
            keyboard: false,
            disableEscapeKeyDown: true,
            fullScreen: false,
            customizeSize: {},
            style: {},
            bodyStyle: {},
            contentWidth: undefined,
            contentHeight: undefined,
            contentStyle: {},
            size: 'md',
            children: null,
            closable: true,
            mask: true,
        };
    });
    afterEach(() => {
        jest.useRealTimers();
        jest.clearAllTimers();
    });

    it('should open modal when open is true', () => {
        const { getByTestId } = render(
            <Modal open data-testid="modal">
                <p>Modal</p>
            </Modal>
        );
        expect(getByTestId('modal')).toBeInTheDocument();
    });

    it('should open modal when visible is true', () => {
        const { getByTestId } = render(
            <Modal visible data-testid="modal">
                <p>Modal</p>
            </Modal>
        );
        expect(getByTestId('modal')).toBeInTheDocument();
    });

    it('should close modal when clicking close icon', () => {
        const onCancel = jest.fn();
        const { getByText } = render(
            <Modal open onCancel={onCancel} closeIcon={<span>X</span>}>
                <p>Modal</p>
            </Modal>
        );
        fireEvent.click(getByText('X'));
        expect(onCancel).toHaveBeenCalled();
    });

    it('should center modal when centered is true', async () => {
        const { getByTestId } = render(
            <Modal open centered data-testid="modal">
                <p>Modal</p>
            </Modal>
        );
       await waitFor(() => {
           expect(getByTestId('modal').querySelector(`.${prefixCls}-wrap`)).toHaveClass(`${prefixCls}-centered`)
        },{timeout: 800})
    });

    it('should render custom footer', () => {
        const { getByText } = render(
            <Modal
                open
                footer={<div>Custom Footer1</div>}
            >
                <p>Modal</p>
            </Modal>
        );
        expect(getByText('Custom Footer1')).toBeInTheDocument();
    });

    it('should show actions by default', async () => {
        const { getByText } = await render(
            <Modal open>
                <p>Modal</p>
            </Modal>
        );
        expect(getByText('Cancel')).toBeInTheDocument();
        expect(getByText('Ok')).toBeInTheDocument();

    });

    it('should hide actions when showActions is false', () => {
        const { queryByText, debug, container } = render(
            <Modal open showActions={false}>
                <p>Modal</p>
            </Modal>
        );
        expect(queryByText('Cancel')).not.toBeInTheDocument();
        expect(queryByText('OK')).not.toBeInTheDocument();
    });

    it('should render custom actions', () => {
        const { getByText } = render(
            <Modal
                open
                actions={
                    () => <button>Custom Action</button>
                }
            >
                <p>Modal</p>
            </Modal>
        );
        expect(getByText('Custom Action')).toBeInTheDocument();
    });

    it('should call onOk when clicking on the ok button', () => {
        const onOk = jest.fn();
        const { getByText } = render(<Modal {...defaultProps} open={true} onOk={onOk} />);
        fireEvent.click(getByText('Ok'));
        expect(onOk).toHaveBeenCalled();
    });

    it('should call onCancel when clicking on the onCancel button', () => {
        const onCancel = jest.fn();
        const { getByText } = render(<Modal {...defaultProps} open={true} onCancel={onCancel} />);
        fireEvent.click(getByText('Cancel'));
        expect(onCancel).toHaveBeenCalled();
    });

    // Check if it closes when clicked outside
    it('should not close the modal when maskClosable is set to false', async () => {
        const onClose = jest.fn();
        render(<Modal {...defaultProps} open={true} onCancel={onClose} maskClosable={false} />);
        const mask = document.body.querySelector(`.${$prefixCls}-modal-wrap`)
        fireEvent.click(mask!);
        expect(onClose).not.toHaveBeenCalled();
    });

    // Test for 'visible' prop
    it('should render Modal when visible is set to true', () => {
        const { container } = render(<Modal {...defaultProps} visible={true} />);
        expect(container).toBeVisible();
    });

    test('测试props: wrapClassName', async () => {
        const props: ModalProps = {
            open: true,
            wrapClassName: 'custom-wrap-class',
        };
        const { container} = render(<Modal {...props} />);
        await waitFor(() => {
            expect(document.body.querySelector('.custom-wrap-class')!).toBeInTheDocument();
        }, {timeout: 500})

    });

    test('测试props: className', () => {
        const props: ModalProps = {
            open: true,
            className: 'custom-class',
        };
        render(<Modal {...props} />);
        expect(document.body.querySelector('.custom-class')).toBeInTheDocument();
    });

    // 代码中未实现
    // test('测试props: getContainer', () => {
    //     const div = document.createElement('div');
    //     const props: ModalProps = {
    //         open: true,
    //         getContainer: () => div,
    //     };
    //     render(<Modal {...props} />);
    //     expect(div.childElementCount).not.toBe(0);
    // });

    test('测试props: zIndex', () => {
        const props: ModalProps = {
            open: true,
            zIndex: 1001,
        };
        const {getByTestId} = render(<Modal {...props} data-testid='modal2'/>);
        expect(getByTestId('modal2').querySelector(`.${prefixCls}-wrap`)).toHaveStyle(`z-index: 1001`);
    });

    test('测试props: bodyStyle', () => {
        const props: ModalProps = {
            open: true,
            bodyStyle: {
                backgroundColor: 'red',
            },
        };
        const { getByTestId } = render(<Modal {...props} data-testid='modal3'/>);
        expect(getByTestId('modal3').querySelector(`.${prefixCls}-body`)).toHaveStyle(`background-color: red`);
    });

    test('测试props: maskStyle', () => {
        const props: ModalProps = {
            open: true,
            maskStyle: {
                backgroundColor: 'blue',
            },
        };
        const { container } = render(<Modal {...props} />);
        const mask = container.ownerDocument.body.querySelector(`.${prefixCls}-mask`)

        expect(mask).toHaveStyle(`background-color: blue`);
    });

    test('测试props: mask', () => {
        const props: ModalProps = {
            open: true,
            mask: false,
        };
        const { container } = render(<Modal {...props} mask={false}/>);
        const mask = container.ownerDocument.body.querySelector(`.${prefixCls}-mask`)
        expect(mask).toBeNull();
    });

    // test('测试props: keyboard', () => {
    //     const oncancel = jest.fn()
    //     const props: ModalProps = {
    //         open: true,
    //         keyboard: true,
    //     };
    //     const wrapper = mount(<Modal {...props} data-testid={'modal4'} onCancel={oncancel} onClose={oncancel}/>);
    //
    //     jest.runAllTimers();
    //     wrapper.update();
    //
    //     wrapper.find('.rc-dialog').simulate('keyDown', { keyCode: KeyCode.ESC });
    //     jest.runAllTimers();
    //     wrapper.update();
    //
    //     expect(oncancel).toHaveBeenCalled()
    // });

    test('测试props: closeIcon', () => {
        const props: ModalProps = {
            open: true,
            closeIcon: <div data-testid="custom-close-icon" />,
        };
        const { getByTestId } = render(<Modal {...props} />);
        expect(getByTestId('custom-close-icon')).toBeInTheDocument();
    });

    test('测试props: modalRender', () => {
        const props: ModalProps = {
            open: true,
            modalRender: (node) => <div data-testid="custom-modal-render">{node}</div>,
        };
        const { getByTestId } = render(<Modal {...props} />);
        expect(getByTestId('custom-modal-render')).toBeInTheDocument();
    });

    // test('测试props: focusTriggerAfterClose', () => {
    //     const buttonRef = React.createRef<HTMLButtonElement>();
    //     const props: ModalProps = {
    //         open: true,
    //         focusTriggerAfterClose: true,
    //         onCancel: () => false,
    //     };
    //     const { getByRole } = render(
    //         <>
    //             <button ref={buttonRef} name='close'>Trigger</button>
    //             <Modal {...props} />
    //         </>
    //     );
    //     buttonRef.current?.focus();
    //     fireEvent.click(getByRole('button', { name: /close/i }));
    //     expect(document.activeElement).toBe(buttonRef.current);
    // });

    test('测试props: fullScreen', () => {
        const props: ModalProps = {
            open: true,
            fullScreen: true,
        };
        const { container, getByTestId } = render(<Modal {...props} data-testid='modal5'/>);
        expect(getByTestId('modal5').querySelector(`.${prefixCls}-fullscreen`)).toBeInTheDocument();
    });

    test('测试props: customizeSize', () => {
        const props: ModalProps = {
            open: true,
            customizeSize: {
                width: '500px',
                height: '500px',
            },
        };
        const { container, getByTestId } = render(<Modal {...props} data-testid='modal6'/>);
        expect(getByTestId('modal6').querySelector(`.${prefixCls}`)).toHaveStyle(`width: 500px; height: 500px`);
    });

    test('测试props: contentWidth', () => {
        const props: ModalProps = {
            open: true,
            contentWidth: '200px',
        };
        const { container, getByTestId } = render(<Modal {...props} data-testid='modal7'/>);
        expect(getByTestId('modal7').querySelector(`.${prefixCls}-body`)).toHaveStyle(`width: 200px`);
    });

    test('测试props: contentHeight', () => {
        const props: ModalProps = {
            open: true,
            contentHeight: '200px',
        };
        const { container, getByTestId } = render(<Modal {...props} data-testid='modal8'/>);
        expect(getByTestId('modal8').querySelector(`.${prefixCls}-body`)).toHaveStyle(`height: 200px`);
    });

    test('测试props: contentStyle', () => {
        const props: ModalProps = {
            open: true,
            contentStyle: {
                backgroundColor: 'yellow',
            },
        };
        const { container, getByTestId } = render(<Modal {...props} data-testid='modal9'/>);
        expect(getByTestId('modal9').querySelector(`.${prefixCls}-body`)).toHaveStyle(`background-color: yellow`);
    });
});
