/**
 * @author Hanz
 * @date 2022/6/17 下午6:04
 * @description popover
 */
import React from 'react';
import {useFloating, offset as floatOffset, flip, shift, autoUpdate} from '@floating-ui/react-dom';
import FloatingPortal from './FloatingPortal';
import useSelectTriggerControl from './useSelectTriggerControl';
import clsx from 'clsx';
import './index.scss';

interface PopoverProps {
    open?: boolean;
    anchorEl?: HTMLElement | null;
    placement?: Placement;
    onClose?: () => void;
    offset?: number;
    className?: string;
    style?: React.CSSProperties;

    [name: string]: any;
}

type Placement =
    | 'top'
    | 'top-start'
    | 'top-end'
    | 'right'
    | 'right-start'
    | 'right-end'
    | 'bottom'
    | 'bottom-start'
    | 'bottom-end'
    | 'left'
    | 'left-start'
    | 'left-end';


//PopoverFloat legacy
const PopoverFloat: React.FC<PopoverProps> = (props) => {
    console.log('popover:::')

    const {open = false, anchorEl, placement = 'bottom', offset = 8, className, style, onClose} = props;
    const {x, y, reference, floating, strategy, refs} = useFloating({
        placement,
        middleware: [floatOffset(offset), flip(), shift()],
        whileElementsMounted: autoUpdate,
    });
    const styleRef = React.useRef<React.CSSProperties>({
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0
    });

    //close popover
    const handleClose = () => {
        onClose?.();
    };

    useSelectTriggerControl([refs.floating.current], open, handleClose);

    React.useLayoutEffect(() => {
        reference(anchorEl as Element);
    }, [anchorEl]);

    React.useEffect(() => {
        if (refs.floating.current) {
            refs.floating.current.style.opacity = '1';
        }
    }, [refs.floating.current]);

    //浮层
    const floatNode = (
        <div
            ref={floating}
            className={'paraui-popover-paper'}
            style={{
                position: strategy,
                top: y ?? 0,
                left: x ?? 0,
                ...style
            }}>
            {props.children}
        </div>
    );

    return (
        <FloatingPortal>
            {
                open && (
                    <div
                        className={clsx('paraui-popover', className)}
                        style={{
                            ...styleRef.current,
                            zIndex: 1500
                        }}
                    >
                        <div style={{
                            ...styleRef.current,
                            zIndex: -1,
                            backgroundColor: 'transparent'
                        }}/>
                        {floatNode}
                    </div>
                )
            }
        </FloatingPortal>
    );
};

export default PopoverFloat;
