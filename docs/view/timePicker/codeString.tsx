export const basicTimePicker = `import TimePicker from "@para-ui/core/TimePicker";
import dayjs, { Dayjs } from "dayjs";

const onChange = (time: Dayjs | null, timeString: string) => {
  console.log(time, timeString);
};

return (
  <>
  <section className={'timePicker-code'}>
        <TimePicker onChange={onChange} />
        <TimePicker
        label={"必填"}
        required={true}
        labelTooltip={{ tooltip: "帮助提示" }}
        error={true}
        helperText={"请选择"}
        />
        <TimePicker
        label={"必填"}
        labelTooltip={{ tooltip: "帮助提示", tooltipType: "line" }}
        />
    </section>
  </>
);
`
export const stepTimePicker = `import TimePicker from "@para-ui/core/TimePicker";

return (
  <>
    <section className={'timePicker-code'}>
        <TimePicker minuteStep={15} secondStep={10} />
    </section>
  </>
);
`
export const use12HoursTimePicker = `import TimePicker from "@para-ui/core/TimePicker";
import dayjs from "dayjs";

const onChange = (time: Dayjs | null, timeString: string) => {
  console.log(time, timeString);
};

return (
  <>
   <section className={'timePicker-code'}>
        <TimePicker use12Hours onChange={onChange} />
        <TimePicker use12Hours format="h:mm:ss A" onChange={onChange} />
        <TimePicker use12Hours format="h:mm a" onChange={onChange} />
    </section>
  </>
);
`
export const formatTimePicker = `import TimePicker from "@para-ui/core/TimePicker";
import dayjs from "dayjs";

const format = "HH:mm";

return (
  <>
    <section className={'timePicker-code'}>
        <TimePicker defaultValue={dayjs("12:08", format)} format={format} />
        <TimePicker
        defaultValue={dayjs("08:08", "mm:ss")}
        format={"mm:ss"}
        showNow={false}
        />
    </section>
  </>
);
`
export const extraTimePicker = `import TimePicker from "@para-ui/core/TimePicker";

return (
  <>
    <section className={'timePicker-code'}>
        <TimePicker renderExtraFooter={() => "extra footer"} />
    </section>
  </>
);
`
export const rangeTimePicker = `import TimePicker from "@para-ui/core/TimePicker";

return (
  <>
    <section className={'timePicker-code'}>
        <TimePicker.RangePicker />
    </section>
  </>
);
`