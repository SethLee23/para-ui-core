// @ts-ignore
if (!Element.prototype.closest) {
    Element.prototype.closest = function (s: string) {
        let el = this;
        if (!document.documentElement.contains(el)) return null;
        do {
            if (el.matches(s)) return el;
            el = el.parentElement!;
        } while (el !== null);
        return null;
    };
}
