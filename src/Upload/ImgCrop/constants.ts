import { $prefixCls } from '../../GlobalContext/constant';

export const PREFIX = `${$prefixCls}-img-crop`;

export const INIT_ZOOM = 1;
export const ZOOM_STEP = 0.1;
export const INIT_ROTATE = 0;
export const ROTATE_STEP = 1;
export const MIN_ROTATE = -180;
export const MAX_ROTATE = 180;
export const DEFAULT_ZOOM_MARKS = {
    '0.5': '',
    '1': '',
    '1.5': '',
    '2': '',
    '2.5': ''
}
export const DEFAULT_ROTATE_MARKS = {
    '-90': '',
    '0': '',
    '90' : ''
}

