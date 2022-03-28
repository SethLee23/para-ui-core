/**
 * @author Hanz
 * @date 2022/2/16 下午5:58
 * @description
 */
export const basicTimePicker = `
import TimePicker from '@para-ui/core/TimePicker';
import moment, {Moment} from 'moment';

const onChange = (time: Moment | null, timeString: string) => {
    console.log(time, timeString);
};

<TimePicker onChange={onChange} defaultValue={moment('00:00:00', 'HH:mm:ss')}/>
<TimePicker defaultValue={moment('00:00:00', 'HH:mm:ss')}
            label={'必填'}
            required={true}
            labelTooltip={{tooltip: '帮助提示'}}
            error={true}
            helperText={'请选择'}
/>
<TimePicker defaultValue={moment('00:00:00', 'HH:mm:ss')}
            label={'必填'}
            labelTooltip={{tooltip: '帮助提示', tooltipType: 'line'}}
/>
`;

export const stepTimePicker = `
import TimePicker from '@para-ui/core/TimePicker';

<TimePicker minuteStep={15} secondStep={10} />
`;

export const use12HoursTimePicker = `
import TimePicker from '@para-ui/core/TimePicker';
import {Moment} from 'moment';

const onChange = (time: Moment | null, timeString: string) => {
    console.log(time, timeString);
};

<TimePicker use12Hours onChange={onChange}/>
<TimePicker use12Hours format="h:mm:ss A" onChange={onChange}/>
<TimePicker use12Hours format="h:mm a" onChange={onChange}/>
`;

export const formatTimePicker = `
import TimePicker from '@para-ui/core/TimePicker';
import moment from 'moment';

const format = 'HH:mm';

<TimePicker defaultValue={moment('12:08', format)} format={format} />
`;

export const extraTimePicker = `
import TimePicker from '@para-ui/core/TimePicker';

<TimePicker renderExtraFooter={() => 'extra footer'}/>
`;

export const rangeTimePicker = `
import TimePicker from '@para-ui/core/TimePicker';

<TimePicker.RangePicker/>
`;
