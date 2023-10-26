/**
 * @author linhd
 * @date 2021/8/10 15:26
 * @description 尾部展开
 */
import React, { FunctionComponent } from 'react';
import { FooterExpansionProps } from './interface';
import MenuMoreLine from '@para-ui/icons/IndentRightFill';
import MenuLessLine from '@para-ui/icons/IndentLeftFill';

export const FooterExpansion: FunctionComponent<FooterExpansionProps> = (props: FooterExpansionProps) => {
    const {
        expansion = true,
        expandIcon,
        shrinkIcon,
        customizeContent,
        clickExpansion,
        version,
        render,
        className
    } = props;

    /** 点击展开/收起按钮 */
    const clickExpansionCom = () => {
        clickExpansion && clickExpansion(!expansion);
    };

    /**
     * 处理内容
     * @return {ReactNode}
     */
    const handContent = () => {
        if (render) return render;
        if (customizeContent) return customizeContent;
        const handIcon = () => {
            if (expansion) {
                if (expandIcon) return expandIcon;
                return (
                    <span className={'icon'}>
                        <MenuMoreLine onClick={clickExpansionCom} />
                    </span>
                );
            } else {
                if (shrinkIcon) return shrinkIcon;
                return (
                    <span className={'icon'}>
                        <MenuLessLine onClick={clickExpansionCom} />
                    </span>
                );
            }
        };
        return (
            <>
                {handIcon()}
                {/* 版本号 */}
                {expansion && version && <span className="version">{version}</span>}
            </>
        );
    };

    // 处理className
    const handClass = (): string => {
        let str: string = 'footer-expansion';
        if (className) str += ` ${className}`;
        if (!expansion) str += ' footer-expansion-shrink';
        return str;
    };

    return <div className={handClass()}>{handContent()}</div>;
};

export default FooterExpansion;
