/**
 * @author Hanz
 * @date 2022/6/16 下午3:42
 * @description useSelectTriggerControl
 */
import React from 'react';

export default function useSelectTriggerControl(elements: (HTMLElement | null)[],
                                                open: boolean,
                                                triggerOpen: (open: boolean) => void) {
    const propsRef = React.useRef<any>(null);
    const elsRef = React.useRef<(HTMLElement | null)[]>([]);
    propsRef.current = {open, triggerOpen};
    elsRef.current = elements;

    React.useEffect(() => {
        function onGlobalMouseDown(event: MouseEvent) {
            let target = event.target as HTMLElement;
            if (target.shadowRoot && event.composed) {
                target = (event.composedPath()[0] || target) as HTMLElement;
            }
            let outsideDom: boolean = elsRef.current.filter((element) => element).every((element) => !element?.contains(target) && element !== target);
            if (propsRef.current.open && outsideDom) {
                propsRef.current.triggerOpen(false);
            }
        }

        window.addEventListener('mousedown', onGlobalMouseDown);

        return () => window.removeEventListener('mousedown', onGlobalMouseDown);

    }, []);
}
