// Empty.test.js

import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import Querying from '../../../src/Querying';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import { sleep } from '../../utils';

describe('Querying', () => {

  test('render', () => {
    render(<Querying/>);
    let dom = document.getElementsByClassName(`${$prefixCls}-querying`)[0];
    expect(dom).toBeInTheDocument();
  });

});