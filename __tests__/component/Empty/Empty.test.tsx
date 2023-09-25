// Empty.test.js

import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import Empty from '../../../src/Empty';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('Empty', () => {

  test('render', () => {
    render(<Empty/>);
    let dom = document.getElementsByClassName(`${$prefixCls}-empty`)[0];
    expect(dom).toBeInTheDocument();
  });

});