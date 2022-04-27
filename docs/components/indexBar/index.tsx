/**
 * @author Hanz
 * @date 2022/4/25 下午7:43
 * @descriptioni indexbar
 */
import React, {FC, useContext} from "react";
import Global from "../../context/global";
import './index.scss';

interface Props {
    // scrollRef: React.MutableRefObject<any>;
}

const IndexBar: FC<Props> = (props) => {
    const {router} = useContext(Global);
    // const {scrollRef} = props;
    const [list, setList] = React.useState<string[]>([]);
    const [current, setCurrent] = React.useState<string>();
    const containerRef = React.useRef<Element>();

    // React.useImperativeHandle(scrollRef, () => ({scrollTo}));

    const handleClick = (title: string) => {
        let anchor: HTMLElement = document.getElementById(title)!;
        if (title === 'API') anchor = document.querySelector('.api-table')!;
        let top = getElementTop(anchor);
        if (containerRef.current)
            containerRef.current.scrollTop = top - 80;
    };

    const getElementTop = (el: HTMLElement) => {
        let actualTop = el.offsetTop;
        let current: any = el.offsetParent;
        while (current !== null) {
            actualTop += current.offsetTop;
            current = current.offsetParent;
            if (!current || current.className === 'para-container-right') {
                break;
            }
        }
        return actualTop;
    };

    const scroll = () => {
        if (!containerRef.current) return;
        let top = containerRef.current.scrollTop;
        let codeBox = containerRef.current.getElementsByClassName('code-box') as any;
        codeBox = [...codeBox, document.querySelector('.api-table')];
        let current: string = '';
        for (let i = 0; i < codeBox.length; i++) {
            let item = codeBox[i];
            if (!item) continue;
            let itemTop = item.offsetTop;
            if (top > itemTop - 50) {
                let itemTitle: Element = item.querySelector('.code-box-title');
                if (item.className === 'api-table') {
                    current = 'API';
                    continue;
                }
                current = itemTitle?.textContent ?? '';
            } else {
                break;
            }
        }
        if (current) setCurrent(current);
    };

    React.useEffect(() => {
        const getDataByDom = () => {
            let C: Element = document.querySelector(".para-container-right")!;
            let codeBox: HTMLCollection = C.getElementsByClassName('code-box');
            let list: string[] = [];
            let current: string = '';
            for (let i = 0; i < codeBox.length; i++) {
                let item = codeBox[i];
                if (!item) continue;
                let itemTitle: Element = item.querySelector('.code-box-title')!;
                if (i === 0) current = itemTitle?.textContent!;
                list.push(itemTitle?.textContent!);
            }
            setCurrent(current);
            setList(list.concat('API'));
        }

        setTimeout(() => {
            getDataByDom();
        }, 500);

        console.log(router)

    }, [router]);

    React.useEffect(() => {
        containerRef.current = document.querySelector(".para-container-right")!;
        if (containerRef.current) {
            containerRef.current.addEventListener('scroll', scroll);
        }

        return () => {
            containerRef.current?.removeEventListener('scroll', scroll);
        }
    }, []);

    return (
        <div className={'index-bar'}>
            <ul>
                {
                    list.map((item: string, idx: number) => {
                        return <li title={item} key={idx} onClick={() => handleClick(item)}>
                            <span className={item === current ? 'current' : ''}>{item}</span>
                        </li>
                    })
                }
            </ul>
        </div>
    );

};


export default IndexBar;
