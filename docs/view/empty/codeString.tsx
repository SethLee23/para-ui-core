/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicEmpty = `
import Empty from '@para-ui/core/Empty';

<Empty/>
`;

export const sizeEmpty = `
import Empty from '@para-ui/core/Empty';

<Empty size={'small'}/>
<Empty/>
`;

export const customEmpty = `
import Empty from '@para-ui/core/Empty';

<Empty image={'https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg'}
       description={'自定义描述'}
       size={'small'}/>
`;

export const refreshEmpty = `
import Empty from '@para-ui/core/Empty';

<Empty size={'small'}
       showRefresh
       onRefresh={() => {
           console.log('refresh');
       }}
/>
`;


