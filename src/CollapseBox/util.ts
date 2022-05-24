export function getTransitionProps(props: any, options: any) {
    const {timeout, style = {}} = props;

    return {
        duration:
            style.transitionDuration || typeof timeout === 'number'
                ? timeout
                : timeout[options.mode] || 0,
        delay: style.transitionDelay,
    };
}

export function getAutoHeightDuration(height: any) {
    if (!height) {
        return 0;
    }
    const constant = height / 36;
    return Math.round((4 + 15 * constant ** 0.25 + constant / 5) * 10);
}
