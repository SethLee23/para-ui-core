import React, { ReactNode } from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import Anchor from '../../../src/Anchor';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

const tree = [
    {
        name: '目录一',
        id: 'tree-1',
        children: []
    },
    {
        name: '目录二',
        id: 'tree-2',
        children: [
            {
                name: '目录二-下级一',
                id: 'tree-2-1',
                children: []
            }
        ]
    },
    {
        name: '目录三',
        id: 'tree-3',
        children: [
            {
                name: '目录三-下级一',
                id: 'tree-3-1',
                children: []
            },
            {
                name: '目录三-下级二',
                id: 'tree-3-2',
                children: [
                    {
                        name: '目录三-下级二-下级一',
                        id: 'tree-3-2-1'
                    }
                ]
            },
            {
                name: '目录三-下级三',
                id: 'tree-3-3',
                children: []
            }
        ]
    },
    {
        name: '目录四',
        id: 'tree-4',
        children: [
            {
                name: '目录四-下级一',
                id: 'tree-4-1'
            }
        ]
    },
    {
        name: '目录五',
        id: 'tree-5',
        children: [
            {
                name: '目录五-下级一',
                id: 'tree-5-1',
                children: []
            },
            {
                name: '目录五-下级二',
                id: 'tree-5-2',
                children: []
            }
        ]
    }
];
const list = [
    {
        name: '锚点一',
        id: 'list-1'
    },
    {
        name: '锚点二',
        id: 'list-2'
    },
    {
        name: '锚点三',
        id: 'list-3'
    },
    {
        name: '锚点四',
        id: 'list-4'
    },
    {
        name: '锚点五',
        id: 'list-5'
    }
];

const renderList = (list: any) => {
    return list.map((item: any, index: number) => {
        return (
            <div
                className="demo-anchor-content"
                id={item.id}
                key={item.id}
            >
                <h3>{item.name}</h3>
                <p>{item.name} - 内容</p>
                {(item.children && renderList(item.children)) || ''}
            </div>
        );
    });
};

// 根据AnchorProps生成测试用例
describe('Anchor Component', () => {
    test('should render Anchor correctly', () => {
        const { getByText } = render(<Anchor list={list}>Test Anchor</Anchor>);
        expect(getByText('Test Anchor')).toBeInTheDocument();
    });

    test('props scrollId', () => {
        render(
            <Anchor
                list={list}
                scrollId="anchor-test-id"
            >
                Test Anchor
            </Anchor>
        );
        expect(document.querySelector(`#anchor-test-id`)).toBeInTheDocument();
    });

    test('props list', () => {
        const { getByText } = render(<Anchor list={list}>Test Anchor</Anchor>);
        expect(getByText('锚点一')).toBeInTheDocument();
    });

    test('props title', () => {
        const { getByText } = render(
            <Anchor
                list={list}
                title="Test Anchor Title"
            >
                Test Anchor
            </Anchor>
        );
        expect(getByText('Test Anchor Title')).toBeInTheDocument();
    });

    test('props placement & className', () => {
        render(
            <Anchor
                list={list}
                title="Test Anchor Title"
                placement="left"
                className="test-anchor"
            >
                {renderList(tree)}
            </Anchor>
        );
        const anchor = document.querySelector('.test-anchor');
        expect(anchor).toBeInTheDocument();
        expect(anchor).toHaveClass(`${$prefixCls}-anchor-left`);
    });
});
