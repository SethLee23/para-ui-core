import * as React from 'react';

export const {isValidElement} = React;

type AnyObject = Record<any, any>;

type RenderProps = undefined | AnyObject | ((originProps: AnyObject) => AnyObject | undefined);

export function replaceElement(
    element: React.ReactNode,
    replacement: React.ReactNode,
    props: RenderProps,
): React.ReactNode {
    if (!isValidElement(element)) return replacement;

    return React.cloneElement(
        element,
        typeof props === 'function' ? props(element.props || {}) : props,
    );
}

export function cloneElement(element: React.ReactNode, props?: RenderProps): React.ReactElement {
    return replaceElement(element, element, props) as React.ReactElement;
}

/** toArray */
export function toArray<T>(list: T | T[]): T[] {
    if (!list) {
        return [];
    }
    return Array.isArray(list) ? list : [list];
}

/** omit */
export function omit<T extends object, K extends keyof T>(
    obj: T,
    fields: K[],
): Omit<T, K> {
    const clone = { ...obj };

    if (Array.isArray(fields)) {
        fields.forEach(key => {
            delete clone[key];
        });
    }

    return clone;
}
