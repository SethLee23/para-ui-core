/**
 * @author Hanz
 * @date 2022/10/9 10:12 AM
 * @description 查找最近的祖先滚动容器
 */
import React from "react";

//容器函数类型
type PopupContainer = (triggerNode: HTMLElement) => HTMLElement;

//判断是否滚动元素
function isOverflowElement(element: HTMLElement): boolean {
    const {overflow, overflowX, overflowY} = window.getComputedStyle(element);
    return /auto|scroll|overlay/.test(overflow + overflowY + overflowX);
}

//最近的祖先滚动元素
export function getNearestOverflowAncestor(node: Node): HTMLElement {
    const parentNode = node.parentNode || node.ownerDocument;
    const nodeName = parentNode?.nodeName?.toLowerCase() || '';

    if (['html', 'body', '#document'].includes(nodeName)) {
        return node?.ownerDocument?.body as HTMLElement;
    }
    if (parentNode instanceof window.HTMLElement && isOverflowElement(parentNode)) {
        return parentNode;
    }
    return getNearestOverflowAncestor(parentNode as HTMLElement);
}

//渲染容器
export default function usePopupContainer(wrapRef: any, customizeContainer?: PopupContainer) {
    const popupRef = React.useRef<any>();

    //浮层渲染容器
    const getPopupContainer = (triggerNode: HTMLElement) => {
        let container: HTMLElement;
        if (!customizeContainer) {
            let rootNode = wrapRef.current?.getRootDomNode?.();
            if (rootNode) {
                container = getNearestOverflowAncestor(rootNode);
                let scrollHeight: number = container.scrollHeight;
                let clientHeight: number = container.clientHeight;
                if (scrollHeight <= clientHeight) {
                    container = document.body;
                }
            } else {
                container = document.body;
            }
            const nodeName = container.nodeName?.toLowerCase();
            if (nodeName !== 'body') {
                if (window.getComputedStyle(container)?.position === 'static') {
                    container.style.position = 'relative';
                }
            }
            popupRef.current = container;
        } else {
            container = customizeContainer(triggerNode) || document.body;
        }
        return container;
    };

    React.useEffect(() => {
        return () => {
            if (popupRef.current)
                popupRef.current.style.position = '';
        }
    }, []);

    return getPopupContainer;
}
