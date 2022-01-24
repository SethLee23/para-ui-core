/**
 * @author linhd
 * @date 2021/8/10 16:35
 * @description 菜单图标
 */
import React, {FunctionComponent} from 'react';
import {LogoProps} from './interface';

export const Logo: FunctionComponent<LogoProps> = (props: LogoProps) => {
    const {
        expansion = true,
        render,
        className
    } = props;

    /**
     * 处理内容
     * @return {ReactNode}
     */
    const handContent = () => {
        if (render) return render;
    }

    /**
     * 处理className
     * @return class名
     */
    const handClass = (): string => {
        let str: string = 'logo paraui-logo';
        if (className) str += ' ' + className;
        if (!expansion) str += ' logo-shrink';
        return str;
    }

    return (
        <div
            className={handClass()}
        >
            {handContent()}
        </div>
    );
}

export default Logo;