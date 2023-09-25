// treeUtil.test.js

import { render } from '@testing-library/react';
import { collapseMotion, renderTreeNodeIcon } from "../../../src/Tree/utils/treeUtil";
import { TreeNodeProps } from '../../../src/Tree/interface';
import { $prefixCls } from "../../../src/GlobalContext/constant";

const prefixCls = `${$prefixCls}-tree`;

describe('collapseMotion', () => {
  it('should return expected transition props', () => {
    expect(collapseMotion).toEqual({
      motionName: `${prefixCls}-motion-collapse`,
      onAppearStart: expect.any(Function),
      onEnterStart: expect.any(Function),
      onAppearActive: expect.any(Function),
      onEnterActive: expect.any(Function),
      onLeaveStart: expect.any(Function),
      onLeaveActive: expect.any(Function),
      onAppearEnd: expect.any(Function),
      onEnterEnd: expect.any(Function),
      onLeaveEnd: expect.any(Function),
      motionDeadline: 500
    });
  });
});


describe('renderTreeNodeIcon', () => {

  it('should render Radio when node is selected', () => {

    const nodeProps: TreeNodeProps = {
      eventKey: '1',
      isLeaf: true,
      expanded: false,
      loading: false,
      checkable: true,
      disabled: false,
      key: 'node-1',
      title: 'Node 1',
      children: []
    };


    const { getByRole } = render(renderTreeNodeIcon(
      nodeProps,
      true,
      1,
      { key: 'id' }
    )!);

    expect(getByRole('radio')).toBeInTheDocument();
  });

  it('should not render Radio when not radioable', () => {
    const nodeProps: TreeNodeProps = {
      eventKey: '1',
      isLeaf: true,
      expanded: false,
      loading: false,
      checkable: true,
      disabled: false,
      key: 'node-1',
      title: 'Node 1',
      children: []
    };
    const { queryByRole } = render(renderTreeNodeIcon(
      nodeProps,
      false,
      1,
      { key: 'id' }
    )!);
    expect(queryByRole('radio')).not.toBeInTheDocument();
  });

});