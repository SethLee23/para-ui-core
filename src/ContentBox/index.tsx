import React, { ReactNode, CSSProperties, forwardRef } from 'react';
import './index.scss';
import Loading, { LoadingProps } from '../Loading';
import Empty, { EmptyProps } from '../Empty';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';

export interface ContentBoxProps {
    /** className */
    className?: string;
    /** className */
    scrollClassName?: string;
    /** style */
    scrollStyle?: CSSProperties;
    /** style */
    style?: CSSProperties;
    /** 是否正在加载 */
    loading?: boolean;
    /** loading 属性*/
    loadingProps?: LoadingProps;
    /** loading 是否显示在内容上方*/
    loadingOverlay?: boolean;
    /** empty */
    empty?: boolean;
    /** 是否支持滚动 */
    scroll?: boolean;
    /** emptyProps */
    emptyProps?: EmptyProps;
    children?: ReactNode;
    /** 自定义加载组件 */
    loadingComponent?: ReactNode;
    /** 自定义空组件 */
    emptyComponent?: ReactNode;
}

const ContentBox = forwardRef<HTMLDivElement, ContentBoxProps>(
    (
        {
            className,
            style,
            loading,
            empty,
            scroll,
            children,
            scrollClassName,
            scrollStyle,
            emptyProps,
            loadingComponent,
            loadingOverlay = true,
            loadingProps,
            emptyComponent
        },
        ref
    ) => {
        const renderLoadingContent = () => {
            if (loading) {
                return loadingComponent ? (
                    <div
                        className={clsx(`${$prefixCls}-content-box-loading`, loadingProps?.className)}
                        style={{
                            ...loadingProps?.style,
                            opacity: loadingProps?.opacity
                        }}
                    >
                        {loadingComponent}
                    </div>
                ) : (
                    <Loading
                        key={loadingOverlay ? 'loading' : 'loading-overlay'}
                        {...loadingProps}
                    />
                );
            }
            return null;
        };

        const renderEmptyContent = () => {
            if (!loading && empty) {
                return (
                    <div className={`${$prefixCls}-content-box-fill`}>
                        {emptyComponent ? emptyComponent : <Empty {...emptyProps} />}
                    </div>
                );
            }
            return null;
        };

        const renderContent = () => {
            const loadingContent = renderLoadingContent();
            // 如果loadingOverlay为false, loading时不显示内容
            if (!loadingOverlay && loadingContent) {
                return <div className={`${$prefixCls}-content-box-fill`}>{loadingContent}</div>;
            }
            const emptyContent = renderEmptyContent();
            if (emptyContent) {
                return emptyContent;
            }

            return scroll ? (
                <div
                    className={clsx(`${$prefixCls}-content-box-scroll`, scrollClassName)}
                    style={scrollStyle}
                >
                    {children}
                </div>
            ) : (
                <>{children}</>
            );
        };

        return (
            <div
                ref={ref}
                className={clsx(`${$prefixCls}-content-box`, className)}
                style={style}
            >
                {renderContent()}
                {renderLoadingContent()}
            </div>
        );
    }
);

ContentBox.displayName = 'ContentBox';

export default ContentBox;
