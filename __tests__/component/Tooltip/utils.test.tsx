import React from 'react';
import ReactDOM from 'react-dom';
import { $rcPrefixCls } from '../../../src/GlobalContext/constant';
import { mapLegacyPlacement, getDisabledCompatibleChildren } from '../../../src/Tooltip/utils';

describe('Tooltip utils', () => {
  test('mapLegacyPlacement', () => {
    const legacyPlacement: Record<string, string> = {
      'bottom-end': 'bottomRight',
      'bottom-start': 'bottomLeft',
      'left-end': 'leftBottom',
      'left-start': 'leftTop',
      'right-end': 'rightBottom',
      'right-start': 'rightTop',
      'top-end': 'topRight',
      'top-start': 'topLeft',
    };
    for (const key in legacyPlacement) {
      expect(mapLegacyPlacement(key as any)).toEqual(legacyPlacement[key]);
    }
  });

  test('getDisabledCompatibleChildren', () => {
    const divEle = <div>test</div>;
    const divEleRes = getDisabledCompatibleChildren(divEle);
    expect(divEleRes).toEqual(divEle);
    const disabeldButtonEle = <button disabled>test</button>;
    const disabeldButtonEleRes = getDisabledCompatibleChildren(disabeldButtonEle);
    /*expect(ReactDOM.render(disabeldButtonEleRes, document.body)).toHaveClass(
      `${$rcPrefixCls}-tooltip-disabled-compatible-wrapper`
    );*/
  });
});
