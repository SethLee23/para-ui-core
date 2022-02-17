/**
* @author Hanz
* @date 2022/2/16 下午5:58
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

