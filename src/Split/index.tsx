import React, {FunctionComponent} from "react";
import {$prefixCls} from '../GlobalContext/constant';
import "./style/index.scss";

interface SplitProps {
    minWidth?: number; // 最小宽度
}

const Split: FunctionComponent<SplitProps> = (props) => {
    const {
        minWidth = 200,
        children
    } = props;

    let startX: number, startWidth: any, startWidthContainer: number;
    const separatorRef: any = React.useRef(null);
    const scalableRef: any = React.useRef(null);
    const containerRef: any = React.useRef(null);
    const [state, setState] = React.useState<any>({
        left: null,
        right: null
    });

    /**
     * 陈夕 2021/4/21 下午3:34
     * desc: 开始拖拽
     * @params
     **/
    const startDrag = (e: any) => {
        startX = e.clientX;
        startWidthContainer = getDivWidth(containerRef.current);
        startWidth = getDivWidth(scalableRef.current);
        document.documentElement.addEventListener("mousemove", onDrag);
        document.documentElement.addEventListener("mouseup", onStopDrag);
    };

    /**
     * 陈夕 2021/4/21 下午3:34
     * desc: 拖拽计算宽度位置，不能出现滚动条，所以要设置临界值
     * @params
     **/
    const onDrag = (e: any) => {
        let newWidth = startWidth + e.clientX - startX;
        if (startWidthContainer - newWidth <= minWidth || newWidth <= minWidth) return;
        scalableRef.current.style.width = newWidth + "px";

    };

    /**
     * 陈夕 2021/4/21 下午3:35
     * desc: 停止拖动，移除事件
     * @params
     **/
    const onStopDrag = (e: any) => {
        document.documentElement.removeEventListener("mousemove", onDrag);
        document.documentElement.removeEventListener("mouseup", onStopDrag);
    };

    /**
     * 陈夕 2021/4/21 下午3:35
     * desc: 获取dom的宽度
     * @params
     **/
    const getDivWidth = (dom: any) => {
        return parseInt(dom.getBoundingClientRect().width, 10);
    };

    React.useEffect(() => {
        if (separatorRef.current) {
            separatorRef.current?.addEventListener("mousedown", startDrag);
        }
    }, [separatorRef]);

    /**
     * 陈夕 2021/4/21 下午3:35
     * desc: 切分传进来的数组的组件值
     * @params
     **/
    React.useEffect(() => {
        if (children && typeof children === "object") {
            setState({left: children, right: null});
        }

        if (children && Array.isArray(children)) {
            const leftComponent = children.slice(0, Math.floor(children.length / 2));
            const rightComponent = children.slice(Math.floor(children.length / 2), children.length);
            setState({left: leftComponent, right: rightComponent});
        }

    }, [children]);

    return (
        <div className={$prefixCls + '-split'} ref={containerRef}>
            <div className="split-left">
                <div className="split-left-content" ref={scalableRef}>
                    {state.left}
                </div>
                <div className="split-separator" ref={separatorRef}><i /><i /></div>
            </div>
            <div className="split-right">
                <div className="split-right-content">
                    {state.right}
                </div>
            </div>
        </div>
    );
};

export default Split;
