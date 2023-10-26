export const colorCardList = [
    '#FFFFFF',
    '#A1A8B3',
    '#999999',
    '#E15B46',
    '#F7DD4A',
    '#DCDF48',
    '#B0DB44',
    '#81CAC9',
    '#8CD6FB',
    '#ACA1F9',
    '#FD98FD',
    '#EAECF1',
    '#5C6573',
    '#808080',
    '#C24027',
    '#D4792C',
    '#B2BC3B',
    '#7CBA37',
    '#4DA2A4',
    '#459ADA',
    '#7765F6',
    '#FA01FD',
    '#D4DAE3',
    '#1D2126',
    '#666666',
    '#911E12',
    '#B65821',
    '#828929',
    '#284C35',
    '#36777C',
    '#2860AB',
    '#5E358F',
    '#AB009D'
];

export const colorCardSketchList = colorCardList.map(color => {
    return { color, title: color };
});
