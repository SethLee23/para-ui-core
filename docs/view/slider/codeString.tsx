/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicSlider = `
import Slider from '@para-ui/core/Slider';

return(
    <>
        <Slider defaultValue={30}/>
        <Slider range defaultValue={[20, 50]}/>
        <Slider defaultValue={60} disabled={true}/>
    </>
)
`;

export const tipFormatter = `
import Slider from '@para-ui/core/Slider';

return(
    <>
        <Slider tipFormatter={(val?: number) => \`\${val}%\`}/>
        <Slider tipFormatter={null}/>
    </>
)
`;

export const sliderEvt = `
import Slider from '@para-ui/core/Slider';

const onChange = (value: number | number[]) => {
    console.log('onChange: ', value);
};

const onAfterChange = (value: number | number[]) => {
    console.log('onAfterChange: ', value);
};

return(
    <>
        <Slider defaultValue={30} onChange={onChange} onAfterChange={onAfterChange}/>
        <Slider
            range
            step={10}
            defaultValue={[20, 50]}
            onChange={onChange}
            onAfterChange={onAfterChange}
        />
    </>
)
`;

export const sliderWithMarks = `
import Slider from '@para-ui/core/Slider';

const marks = {
    0: '0°C',
    26: '26°C',
    37: '37°C',
    100: {
        style: {
            color: '#f50',
        },
        label: <strong>100°C</strong>
    }
};

return(
    <>
        <h4>included=true</h4>
        <Slider marks={marks} defaultValue={37} />
        <h4>included=false</h4>
        <Slider marks={marks} included={false} defaultValue={37} />
        <h4>marks & step</h4>
        <Slider marks={marks} step={10} defaultValue={37} />
        <h4>step=null</h4>
        <Slider marks={marks} step={null} defaultValue={37} />
    </>
)
`;

export const sliderVertical = `
import Slider from '@para-ui/core/Slider';

const marks = {
    0: '0°C',
    26: '26°C',
    37: '37°C',
    100: {
        style: {
            color: '#f50',
        },
        label: <strong>100°C</strong>
    }
};

return(
    <>
        <div style={style}>
        <Slider vertical defaultValue={30} />
        </div>
        <div style={style}>
            <Slider vertical range step={10} defaultValue={[20, 50]} />
        </div>
        <div style={style}>
            <Slider vertical range marks={marks} defaultValue={[26, 37]} />
        </div>
    </>
)
`;

export const draggableTrack = `
import Slider from '@para-ui/core/Slider';

return(
    <>
        <Slider range={{draggableTrack: true}} defaultValue={[20, 50]}/>
    </>
)
`;


