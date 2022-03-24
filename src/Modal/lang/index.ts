import en from './en_US';
import zh from './zh_CN';

export default {
    zh,
    en,
}

export interface ModalLocale {
    ok: string;
    cancel: string;
}

let runtimeLocale: ModalLocale = {
    ...(zh as ModalLocale)
};

export function changeConfirmLocale(newLocale?: ModalLocale) {
    if (newLocale) {
        runtimeLocale = {
            ...runtimeLocale,
            ...newLocale,
        };
    } else {
        runtimeLocale = {
            ...(zh as ModalLocale),
        };
    }
}

export function getConfirmLocale() {
    return runtimeLocale;
}
