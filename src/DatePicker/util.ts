import {PickerMode} from 'rc-picker/lib/interface';
import {PickerLocale} from './generatePicker';
import {SharedTimeProps} from "rc-picker/lib/panels/TimePanel";
import dayjs from 'dayjs';
import {getNearestOverflowAncestor} from "../GlobalContext/usePopupContainer";

export function getPlaceholder(
    picker: PickerMode | undefined,
    locale: PickerLocale,
    customizePlaceholder?: string,
): string {
    if (customizePlaceholder !== undefined) {
        return customizePlaceholder;
    }

    if (picker === 'year' && locale.lang.yearPlaceholder) {
        return locale.lang.yearPlaceholder;
    }
    if (picker === 'quarter' && locale.lang.quarterPlaceholder) {
        return locale.lang.quarterPlaceholder;
    }
    if (picker === 'month' && locale.lang.monthPlaceholder) {
        return locale.lang.monthPlaceholder;
    }
    if (picker === 'week' && locale.lang.weekPlaceholder) {
        return locale.lang.weekPlaceholder;
    }
    if (picker === 'time' && locale.timePickerLocale.placeholder) {
        return locale!.timePickerLocale.placeholder;
    }
    return locale.lang.placeholder!;
}

export function getRangePlaceholder(
    picker: PickerMode | undefined,
    locale: PickerLocale,
    customizePlaceholder?: [string, string],
) {
    if (customizePlaceholder !== undefined) {
        return customizePlaceholder;
    }

    if (picker === 'year' && locale.lang.yearPlaceholder) {
        return locale.lang.rangeYearPlaceholder;
    }
    if (picker === 'month' && locale.lang.monthPlaceholder) {
        return locale.lang.rangeMonthPlaceholder;
    }
    if (picker === 'week' && locale.lang.weekPlaceholder) {
        return locale.lang.rangeWeekPlaceholder;
    }
    if (picker === 'time' && locale.timePickerLocale.placeholder) {
        return locale!.timePickerLocale.rangePlaceholder;
    }
    return locale.lang.rangePlaceholder;
}

function toArray<T>(list: T | T[]): T[] {
    if (!list) {
        return [];
    }
    return Array.isArray(list) ? list : [list];
}

export function getTimeProps<DateType, DisabledTime>(
    props: { format?: string; picker?: PickerMode } & Omit<
      SharedTimeProps<DateType>,
      'disabledTime'
    > & {
        disabledTime?: DisabledTime;
      },
  ) {
    const { format, picker, showHour, showMinute, showSecond, use12Hours } = props;
  
    const firstFormat = toArray(format)[0];
    const showTimeObj = { ...props };
  
    if (firstFormat && typeof firstFormat === 'string') {
      if (!firstFormat.includes('s') && showSecond === undefined) {
        showTimeObj.showSecond = false;
      }
      if (!firstFormat.includes('m') && showMinute === undefined) {
        showTimeObj.showMinute = false;
      }
      if (
        !firstFormat.includes('H') &&
        !firstFormat.includes('h') &&
        !firstFormat.includes('K') &&
        !firstFormat.includes('k') &&
        showHour === undefined
      ) {
        showTimeObj.showHour = false;
      }
      if ((firstFormat.includes('a') || firstFormat.includes('A')) && use12Hours === undefined) {
        showTimeObj.use12Hours = true;
      }
    }
  
    if (picker === 'time') {
      return showTimeObj;
    }
  
    if (typeof firstFormat === 'function') {
      // format of showTime should use default when format is custom format function
      delete showTimeObj.format;
    }
  
    return {
      showTime: showTimeObj,
    };
}

export function formatPickerValue(value: unknown, format?: string) {
    if (typeof value === 'string') {
        if (value === '') return null;
        if (format) {
            if (dayjs(value, format).isValid())
                return dayjs(value, format);
        } else {
            if (dayjs(value).isValid())
                return dayjs(value);
        }
        return null;
    }
    return value;
}

export function mergedLocale(locale: { lang: any; timeLang: any }, defaultLocale: PickerLocale) {
    let lang = {...defaultLocale?.lang, ...(locale?.lang || {})};
    let timePickerLocale = {...defaultLocale?.timePickerLocale, ...(locale?.timeLang || {})};
    return {lang, timePickerLocale}
}

//最近的绝对定位滚动元素
export function getNearestAbsoluteAncestor(node: Node, pos: string): HTMLElement | null {
    const parentNode = node.parentNode;
    const nodeName = parentNode?.nodeName?.toLowerCase() || '';
    if (['html', 'body', '#document'].includes(nodeName)) {
        return null;
    }
    if (parentNode instanceof window.HTMLElement) {
        const {position} = window.getComputedStyle(parentNode);
        if (new RegExp(pos).test(position))
            return parentNode;
    }
    return getNearestAbsoluteAncestor(parentNode as HTMLElement, pos);
}

//下拉弹出框关闭时，隔离dom污染
export function isolationPopupPollution(open: boolean, uniqueCls: string) {
    let popupDom = document.getElementsByClassName(`${uniqueCls}`)[0];
    if (!popupDom) return;
    let position = open ? 'fixed' : 'absolute';
    let nearestDom = getNearestAbsoluteAncestor(popupDom, position);
    if (!nearestDom) return;
    if (!open) { //关闭弹框
        nearestDom.style.position = 'fixed';
        nearestDom.style.left = '-9999px';
        nearestDom.style.top = '-9999px';
    } else { //打开弹框
        nearestDom.style.position = 'absolute';
        nearestDom.style.left = '0';
        nearestDom.style.top = '0';
    }
}

//浮层渲染容器
export function getPopupContainer(triggerNode: HTMLElement, customizeContainer: any, that: any) {
    let container: HTMLElement;
    if (!customizeContainer) {
        let rootNode = that.wrapRef.current;
        if (rootNode) {
            container = getNearestOverflowAncestor(rootNode);
            let scrollHeight: number = container.scrollHeight;
            let clientHeight: number = container.clientHeight;
            if (scrollHeight <= clientHeight) {
                container = document.body;
            }
        } else {
            container = document.body;
        }
        const nodeName = container.nodeName?.toLowerCase();
        if (nodeName !== 'body') {
            if (window.getComputedStyle(container)?.position === 'static') {
                container.style.position = 'relative';
            }
        }
        that.popupRecord = container;
    } else {
        container = customizeContainer(triggerNode) || document.body;
    }
    return container;
}
