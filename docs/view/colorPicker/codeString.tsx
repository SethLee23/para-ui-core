export const SketchCode = `import SketchPicker from "@para-ui/core/ColorPicker";

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
  console.log(":::::color picker::::", color);
  setColor({ color: color.rgb });
};

return (
  <>
    <SketchPicker color={color.color} onChange={handleChange} />
  </>
);
`
export const SketchClearCode = `import SketchPicker from "@para-ui/core/ColorPicker";

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
  console.log(":::::color picker::::", color);
  setColor({ color: color.rgb });
};

const onClear = () => {
  setColor({});
};

return (
  <>
    <SketchPicker
      color={color.color}
      onChange={handleChange}
      clear
      onClear={onClear}
    />
  </>
);
`
export const ChromeCode = `import { ChromePicker } from "@para-ui/core/ColorPicker";

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
  console.log(":::::color picker::::", color);
  setColor({ color: color.rgb });
};

return (
  <>
    <ChromePicker color={color.color} onChange={handleChange} />
  </>
);
`
export const SwatchesCode = `import { SwatchesPicker } from "@para-ui/core/ColorPicker";

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
  console.log(":::::color picker::::", color);
  setColor({ color: color.rgb });
};

return (
  <>
    <SwatchesPicker color={color.color} onChange={handleChange} />
  </>
);
`
export const CompactCode = `import { CompactPicker } from "@para-ui/core/ColorPicker";

const [color, setColor] = React.useState<any>({});

const handleChange = (color: any) => {
  console.log(":::::color picker::::", color);
  setColor({ color: color.rgb });
};

return (
  <>
    <CompactPicker color={color.color} onChange={handleChange} />
  </>
);
`