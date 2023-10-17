import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import SketchPicker, {ChromePicker, SwatchesPicker, CompactPicker} from 'src/ColorPicker';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {SketchCode, ChromeCode, SwatchesCode, CompactCode, SketchClearCode} from './codeString';
import apiData from './api';
import './index.scss';

//color picker
const ParaColorPicker: FunctionComponent = () => {
    const [color, setColor] = React.useState<any>({});

    const handleChange = (color: any) => {
        console.log(':::::color picker::::', color);
        setColor({color: color.rgb});
    };

    const onClear = () => {
        setColor({});
    };

    return (
        <div className={'paraui-colorPicker-demo'}>
            <Title name={'颜色选择器'}>代码演示</Title>
            <CodeBox components={{SketchPicker}} code={SketchCode} title={'基本'} description={'最简单的用法。'}>
                <SketchPicker color={color.color} onChange={handleChange}/>
            </CodeBox>
            <CodeBox components={{SketchPicker}} code={SketchClearCode} title={'清除'} description={'带清除按钮'}>
                <SketchPicker color={color.color} onChange={handleChange} clear onClear={onClear}/>
            </CodeBox>
            {/* <CodeBox code={ChromeCode} title={'ChromePicker'} description={'ChromePicker。'}>
                <ChromePicker color={color.color} onChange={handleChange}/>
            </CodeBox>
            <CodeBox code={SwatchesCode} title={'SwatchesPicker'} description={'SwatchesPicker。'}>
                <SwatchesPicker color={color.color} onChange={handleChange}/>
            </CodeBox> */}
            <CodeBox components={{SketchPicker,CompactPicker}} code={CompactCode} title={'CompactPicker'} description={'CompactPicker。'}>
                <CompactPicker color={color.color} onChange={handleChange}/>
            </CodeBox>
            <APITable data={apiData} link={'https://casesandberg.github.io/react-color/#api'}/>
        </div>
    );
};

export default ParaColorPicker;
