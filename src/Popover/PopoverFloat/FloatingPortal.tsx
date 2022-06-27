/**
 * @author Hanz
 * @date 2022/6/17 下午2:20
 * @description
 */
import React, {useLayoutEffect} from 'react';
import {createPortal} from 'react-dom';

const DEFAULT_ID = 'paraui-popover-root';

export const useFloatingPortalNode = ({
                                          id = DEFAULT_ID,
                                          enabled = true,
                                      }: {
    id?: string;
    enabled?: boolean;
} = {}) => {
    const [portalEl, setPortalEl] = React.useState<HTMLElement | null>(null);

    useLayoutEffect(() => {
        if (!enabled) {
            return;
        }

        const rootNode = document.getElementById(id);

        if (rootNode) {
            setPortalEl(rootNode);
        } else {
            const newPortalEl = document.createElement('div');
            newPortalEl.id = id;
            setPortalEl(newPortalEl);

            if (!document.body.contains(newPortalEl)) {
                document.body.appendChild(newPortalEl);
            }
        }
    }, [id, enabled]);

    return portalEl;
};

const FloatingPortal = ({
                            children,
                            id = DEFAULT_ID,
                            root = null,
                        }: {
    children?: React.ReactNode;
    id?: string;
    root?: HTMLElement | null;
}): React.ReactPortal | null => {
    const portalNode = useFloatingPortalNode({id, enabled: !root});

    if (root) {
        return createPortal(children, root);
    }
    if (portalNode) {
        return createPortal(children, portalNode);
    }
    return null;
};

export default FloatingPortal;
