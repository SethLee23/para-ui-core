import React, { useEffect, useState, useMemo, useRef } from 'react';
import { AnchorItem, AnchorMap, AnchorProps } from './type';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';
import AnchorMenu from './anchorMenu';
import ToRight from '@para-ui/icons/ToRight';
import ToLeft from '@para-ui/icons/ToLeft';
import PreviewOpen from '@para-ui/icons/PreviewOpen';
import Search from '../Search';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { debounce, throttle } from '@paraview/lib';

import './index.scss';

const Anchor = (props: AnchorProps) => {
    const {
        style,
        className,
        title = '',
        scrollId = `${$prefixCls}-anchor-scroll-id`,
        list = [],
        listClassName,
        scrollClassName,
        placement = 'right',
        allExpanded = true,
        search = false,
        customPrefixIcon,
        listWidth
    } = props;

    const intl = useFormatMessage('TextEditor', localeJson);

    const [currentAnchorId, setCurrentAnchorId] = useState<string>(''); // 当前锚点id
    // 判断list中是否存在children，切换不同的样式
    const [isTree, setIsTree] = useState(false);
    const [anchorMap, setAnchorMap] = useState<AnchorMap>({});
    // 目录折叠状态
    const [collapse, setCollapse] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const [searchResult, setSearchResult] = useState<AnchorItem[] | null>(null);

    const constData = useRef({
        currentAnchorId: '',
        anchorList: list,
        anchorMap: {},
        searchValue: '',
        scrolling: false
    });

    const scrollPadding = collapse ? '50px' : listWidth ? `${listWidth + 20}px` : '160px';

    useEffect(() => {
        constData.current.anchorList = list;
        // 初始化list数据为map，方便查找。 增加是否展开的字段、增加父节点id
        const anchorMap: AnchorMap = {};
        let isT = false;
        const formatList = (list: AnchorItem[], parentId = '') => {
            list.forEach(item => {
                if (item?.expanded === undefined || item?.expanded === null) {
                    item.expanded = false;
                }
                if (parentId) {
                    item.parentId = parentId;
                }
                anchorMap[item.id] = item;
                if (item.children) {
                    isT = true;
                    formatList(item.children, item.id);
                }
            });
        };
        formatList(list);
        setIsTree(isT);
        constData.current.anchorMap = anchorMap;
        setAnchorMap(anchorMap);
    }, [list]);

    // 监听滚动事件,获取当前页面的锚点
    useEffect(() => {
        const anchorView = document.getElementById(scrollId);
        const handleScroll = throttle(async () => {
            if (constData.current.scrolling) return;
            const anchors = anchorView?.querySelectorAll('[id]') || [];
            const anchorArray = Array.from(anchors);
            const anchorArrayWithOffsetTop = anchorArray.map((item: any) => {
                return {
                    id: item.id,
                    offsetTop: item.offsetTop - (anchorView?.offsetTop || 0)
                };
            });
            // 记录最大的offsetTop id 当滚动到最底部时，锚点定位到最后一个
            let maxOffsetTop = 0;
            let maxOffsetTopId = '';
            const cAnchor = anchorArrayWithOffsetTop.find(item => {
                if (maxOffsetTop < item.offsetTop) {
                    maxOffsetTop = item.offsetTop;
                    maxOffsetTopId = item.id;
                }
                return item.offsetTop >= (anchorView?.scrollTop || 0);
            });
            if (cAnchor?.id !== constData.current.currentAnchorId) {
                let cAnchorId = cAnchor?.id || '';
                if (anchorView?.scrollTop && !cAnchor?.id) cAnchorId = maxOffsetTopId;
                setCurrentAnchorId(cAnchorId);
            }
        }, 300);
        // 监听滚动
        handleScroll();
        anchorView?.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            anchorView?.addEventListener('scroll', handleScroll);
        };
    }, []);

    const handleClick = (id: string) => {
        const anchorView = document.getElementById(scrollId);
        const anchors = anchorView?.querySelectorAll('[id]') || [];
        const index = Array.from(anchors).findIndex((item: any) => {
            return String(item.id) === String(id);
        });
        const anchorElement: any = anchors[index];
        if (anchorElement) {
            setCurrentAnchorId(id);
            constData.current.currentAnchorId = id;
            constData.current.scrolling = true;
            setTimeout(() => {
                constData.current.scrolling = false;
            }, 1000);
            anchorView?.scrollTo({
                top: anchorElement?.offsetTop || 0 - (anchorView?.offsetTop || 0),
                behavior: 'smooth'
            });
        }
    };

    const handleExpandAll = () => {
        // anchorMap 每一项的expanded都设置为true
        Object.keys(anchorMap).forEach(key => {
            anchorMap[key].expanded = true;
        });
        setAnchorMap({ ...anchorMap });
    };

    /**
     * @desc 搜索 - 防抖
     */
    const onSearch = useMemo(
        () =>
            debounce(async () => {
                const val = constData.current.searchValue;
                if (!val) {
                    setSearchResult(null);
                    return;
                }
                const anchorList = constData.current.anchorList || [];
                const result: AnchorItem[] = [];
                const searchList = (list: AnchorItem[], parentId = '') => {
                    list.forEach(item => {
                        if (item?.name?.indexOf(val) > -1) {
                            result.push(item);
                        }
                        if (item.children) {
                            searchList(item.children, item.id);
                        }
                    });
                };
                searchList(anchorList);
                setSearchResult(result);
            }, 200),
        []
    );

    const titleMemo = useMemo(() => {
        if (!title) return null;
        return (
            <>
                <div className={`anchor-menu-title`}>
                    <div className="title">{title}</div>
                    <div className="opera-area">
                        {isTree && allExpanded && (
                            <>
                                <PreviewOpen onClick={handleExpandAll} />
                                <div className="split-line"></div>
                            </>
                        )}
                        <div onClick={() => setCollapse(true)}>{placement === 'left' ? <ToLeft /> : <ToRight />}</div>
                    </div>
                </div>
                {search && (
                    <Search
                        size='small'
                        value={searchValue}
                        onChange={val => {
                            setSearchValue(val);
                            constData.current.searchValue = val;
                            onSearch();
                        }}
                        onClickRightIcon={onSearch}
                        onEnter={onSearch}
                        onClear={() => {
                            setSearchValue('');
                            constData.current.searchValue = '';
                            setSearchResult(null);
                        }}
                        placeholder={intl('pleaseEnter')}
                        style={{padding: '0 4px', marginBottom: '6px'}}
                    />
                )}
            </>
        );
    }, [title, isTree, searchValue, handleExpandAll, onSearch]);

    const AnchorListMemo = useMemo(() => {
        if (!list?.length) return null;
        if (collapse)
            return (
                <div
                    className="collapse-icon-area"
                    onClick={() => setCollapse(false)}
                >
                    {placement === 'left' ? <ToRight /> : <ToLeft />}
                </div>
            );
        const anchorList = searchResult ? searchResult : list;
        return (
            <div
                className={clsx(`anchor-menu-list`, listClassName)}
                style={{
                    width: listWidth ? `${listWidth}px` : '140px'
                }}
            >
                {titleMemo}
                {anchorList.map((item, index) => {
                    return (
                        <AnchorMenu
                            data={item}
                            key={item?.id}
                            currentAnchorId={currentAnchorId}
                            handleClick={handleClick}
                            isTree={searchResult ? false : isTree}
                            anchorMap={anchorMap}
                            setAnchorMap={setAnchorMap}
                            customPrefixIcon={customPrefixIcon}
                            onlyOneLevel={searchResult ? true : false}
                        />
                    );
                })}
            </div>
        );
    }, [
        list,
        currentAnchorId,
        listClassName,
        handleClick,
        isTree,
        titleMemo,
        anchorMap,
        customPrefixIcon,
        collapse,
        searchResult
    ]);

    return (
        <div
            className={clsx(`${$prefixCls}-anchor`, className, {
                [`${$prefixCls}-anchor-${placement}`]: placement
            })}
            style={style}
        >
            {placement === 'left' && AnchorListMemo}
            <div
                id={scrollId}
                className={clsx(`anchor-scroll`, scrollClassName)}
                style={{
                    paddingLeft: placement === 'left' ? scrollPadding : '0',
                    paddingRight: placement === 'right' ? scrollPadding : '0'
                }}
            >
                {props.children}
            </div>
            {placement === 'right' && AnchorListMemo}
        </div>
    );
};

export default Anchor;
