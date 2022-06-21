/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicHelp = `
import Help from '@para-ui/core/Help';

<Help title={'帮助提示'}/>
`;

export const helpNotArrow = `
import Help from '@para-ui/core/Help';

<Help title={'帮助提示'} arrow={false} placement={'top'}/>
`;

export const helpPlacement = `
import Help from '@para-ui/core/Help';

<Help title={'帮助提示'} placement={'right'}/>
`;

export const anchorHelp = `
import Help from '@para-ui/core/Help';
import FeiShu from "@para-ui/icons/FeiShu";

<Help title={'帮助提示'} placement={'right'}>
    <FeiShu/>
</Help>
`;

export const interactiveHelp = `
import Help from '@para-ui/core/Help';

<Help title={'帮助提示'} interactive leaveDelay={3000}/>
`;


