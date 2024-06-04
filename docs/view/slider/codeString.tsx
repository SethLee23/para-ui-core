/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicSlider = `
import Slider from '@para-ui/core/Slider';

return(
    <>
        <Slider defaultValue={30} tooltipVisible/>
        <Slider range defaultValue={[20, 50]}/>
        <Slider defaultValue={60} disabled={true}/>
    </>
)
`;

export const inputNumberSlider = `
import React from 'react';
import Slider from '@para-ui/core/Slider';
import InputNumber from "@para-ui/core/InputNumber";

const [value, setValue] = React.useState(20)

return (
    <>
        <Slider 
            defaultValue={30} 
            tooltipVisible 
            disabled={false} 
            value={value} 
            onChange={(val) => { setValue(val) }} 
            suffix={ <InputNumber style={{width: 100}} value={value} onChange={(val) =>  setValue(val)  } /> } 
        />
   
        <div 
            style={{display: 'flex', alignItems: 'center', width: '100%'}}> 
                <Slider 
                    defaultValue={30} 
                    tooltipVisible 
                    disabled={false} 
                    value={value} 
                    onChange={(val) =>  setValue(val) } /> 
                        <InputNumber 
                            style={{width: 100, marginLeft: 10, boxSizing: 'border-box'}} 
                            value={value} 
                            onChange={(val) =>  setValue(val) } 
                />
        </div>
    </>    
)
`

export const iconSlider = `
import Slider from '@para-ui/core/Slider';
import VoiceNone from "@para-ui/icons/VoiceNone";
import VoiceBig from "@para-ui/icons/VoiceBig";

const [value, setValue] = React.useState(20)

return (
    <Slider 
        defaultValue={30} 
        tooltipVisible 
        disabled={false} 
        value={value} 
        onChange={(val) => { setValue(val) }} 
        prefix={<VoiceNone color={'secondary'}/>} 
        suffix={<VoiceBig color={'secondary'}/>} 
    />
)
`

export const iconButtonSlider = `
import Slider from '@para-ui/core/Slider';
import Button from "@para-ui/core/Button";
import PlusCircle from "@para-ui/icons/PlusCircle";
import MinusCircle from "@para-ui/icons/MinusCircle";


const [value, setValue] = React.useState(20)

return (
<>
    <Slider 
        defaultValue={30} 
        tooltipVisible 
        disabled={false} 
        value={value} 
        onChange={(val) => { setValue(val) }} 
        prefix={ 
            <Button.IconButton 
                variant={'text'} 
                onClick={() => { setValue(value - 1) }}> <MinusCircle/> </Button.IconButton> } 
                suffix={ <Button.IconButton variant={'text'} onClick={() => setValue(value + 1)}
            >
                <PlusCircle/> 
            </Button.IconButton> } 
    />
    <br/>
    <br/>
    <Slider 
        defaultValue={30} 
        tooltipVisible 
        disabled={true} 
        value={value} 
        onChange={(val) => { setValue(val) }} 
        prefix={ 
            <Button.IconButton 
                disabled 
                variant={'text'} 
                onClick={() => { setValue(value - 1) }}
            >
                <MinusCircle/>
            </Button.IconButton> 
            } 
        suffix={
            <Button.IconButton 
                disabled 
                variant={'text'} 
                onClick={() => setValue(value + 1)}
            >
                <PlusCircle/>
            </Button.IconButton> 
        } 
    />
</>
)
`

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


