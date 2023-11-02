/**
 * 查找元素
 * @param el 当前元素
 * @param selector 查找元素class
 */
export const closest = (el: any, selector: any) => {
    const matchesSelector = el.matches || el.webkitMatchesSelector || el.mozMatchesSelector || el.msMatchesSelector;
    while (el) {
        if (matchesSelector.call(el, selector)) {
            break;
        }
        el = el.parentElement;
    }
    return el;
};
