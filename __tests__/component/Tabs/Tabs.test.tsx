import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { $prefixCls } from '../../../src/GlobalContext/constant';
import Tabs, { TabsType } from '../../../src/Tabs';

const tabsData = [
  { label: 'Tab1', value: 'Tab1' },
  { label: 'Tab2', value: 'Tab2' },
  { label: 'Tab3', value: 'Tab3' },
];
const modes: TabsType[] = ['line', 'card', 'editable-card', 'track', 'card-container'];

describe('Tabs Component', () => {
  it('传入的data正确渲染出tab，且渲染出来的tab数量正确', () => {
    const { getByTestId, container } = render(
      <Tabs data={tabsData} data-testid='tabs-component' />
    );
    expect(getByTestId('tabs-component')).toBeInTheDocument();
    expect(container.querySelectorAll('.component-tabs-tab')).toHaveLength(tabsData.length);
  });

  it('正确根据value或activeKey渲染出当前选中的tab', () => {
    const activeValue = 'Tab2';
    const { container: containerValue } = render(<Tabs data={tabsData} value={activeValue} />);
    const { container: containerKey } = render(<Tabs data={tabsData} activeKey={activeValue} />);
    const index = tabsData.findIndex((item) => item.value === activeValue);
    expect(containerValue.querySelectorAll('.component-tabs-tab')[index]).toHaveClass(
      'component-tabs-tab-active'
    );
    expect(containerKey.querySelectorAll('.component-tabs-tab')[index]).toHaveClass(
      'component-tabs-tab-active'
    );
  });

  it('type和mode属性都可以控制tabs的类型，并正确渲染不同类型的tabs', () => {
    modes.forEach((mode) => {
      const testid = `tabs-component-${mode}`;
      const modeTestid = `mode-${testid}`;
      render(<Tabs data={tabsData} mode={mode} data-testid={modeTestid} />);
      expect(screen.getByTestId(modeTestid)).toHaveClass(
        mode === 'line' ? `${$prefixCls}-tabs` : `${$prefixCls}-tabs-${mode}`
      );
      const typeTestid = `type-${testid}`;
      render(<Tabs data={tabsData} type={mode} data-testid={typeTestid} />);
      expect(screen.getByTestId(typeTestid)).toHaveClass(
        mode === 'line' ? `${$prefixCls}-tabs` : `${$prefixCls}-tabs-${mode}`
      );
    });
  });

  it('mode为card-container，设置radio属性时，渲染单选功能，且点击后触发onRadioChange', () => {
    const onRadioChange = jest.fn();
    const { container } = render(
      <Tabs
        data={tabsData}
        mode='card-container'
        radio
        radioValue='Tab3'
        onRadioChange={onRadioChange}
      />
    );
    const radios = container.querySelectorAll(`.${$prefixCls}-radio`) ?? [];
    expect(radios).toHaveLength(tabsData.length);
    radios.forEach((radio, index) => {
      fireEvent.click(radio);
      expect(onRadioChange).toHaveBeenCalledWith(tabsData[index].value);
    });
  });

  it('设置showHelp属性时，渲染帮助提示', () => {
    const tabsDataWithTip = [
      ...tabsData,
      {
        label: 'TabTip',
        value: 'TabTip',
        showHelp: true,
        helpProps: { title: '提示' },
      },
    ];
    const { container } = render(<Tabs data={tabsDataWithTip} />);
    const helpBtns = container.querySelectorAll(`.${$prefixCls}-help`) ?? [];
    expect(helpBtns).toHaveLength(1);
  });

  it('设置editable属性时，标签页是否可以被关闭，且触发onEdit', () => {
    const onEdit = jest.fn();
    const { container } = render(<Tabs data={tabsData} editable onEdit={onEdit} />);
    const removeBtns = container.querySelectorAll('.component-tabs-tab-remove') ?? [];
    removeBtns.forEach((btn, index) => {
      fireEvent.click(btn);
      expect(onEdit).toHaveBeenCalledWith(tabsData[index], tabsData[index].value, 'remove');
    });
  });

  it('设置showAdd属性时，是否渲染新增按钮，且触发onAdd', () => {
    const onAdd = jest.fn();
    const { container } = render(<Tabs data={tabsData} editable showAdd onAdd={onAdd} />);
    const addBtn = container.querySelector('.component-tabs-nav-add');
    expect(addBtn).toBeInTheDocument();
    if (addBtn) {
      fireEvent.click(addBtn);
      expect(onAdd).toHaveBeenCalledWith(expect.anything());
    }
  });

  it('点击tab能够切换tab，且且触发onChange', () => {
    const index = 1;
    const onChange = jest.fn();
    const { container } = render(<Tabs data={tabsData} onChange={onChange} />);
    const tabItems = container.querySelectorAll('.component-tabs-tab-btn') ?? [];
    tabItems[index] && fireEvent.click(tabItems[index]);
    expect(onChange).toHaveBeenCalledWith(tabsData[index].value, tabsData[index]);
  });
});
