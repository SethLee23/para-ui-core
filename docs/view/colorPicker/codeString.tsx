/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const SketchCode = `
import SketchPicker from '@para-ui/core/ColorPicker';

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
    console.log(':::::color picker::::', color);
    setColor({color: color.rgb});
};

<SketchPicker color={color.color} onChange={handleChange}/>
`;

export const ChromeCode = `
import {ChromePicker} from '@para-ui/core/ColorPicker';

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
    console.log(':::::color picker::::', color);
    setColor({color: color.rgb});
};

<ChromePicker color={color.color} onChange={handleChange}/>
`;

export const SwatchesCode = `
import {SwatchesPicker} from '@para-ui/core/ColorPicker';

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
    console.log(':::::color picker::::', color);
    setColor({color: color.rgb});
};

<SwatchesPicker color={color.color} onChange={handleChange}/>
`;

export const CompactCode = `
import {CompactPicker} from '@para-ui/core/ColorPicker';

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
    console.log(':::::color picker::::', color);
    setColor({color: color.rgb});
};

<CompactPicker color={color.color} onChange={handleChange}/>
`;


