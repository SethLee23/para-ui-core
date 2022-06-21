/**
 * @author Hanz
 * @date 2022/2/15 下午2:02
 * @description
 */
export const iconBtnGroup = `
import ButtonGroup from '@para-ui/core/ButtonGroup';
import Search from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

const handleClick = (data: any, evt: any) => {
    console.log('btn group click::::', data, evt);
};

<ButtonGroup showToolTip={true}
             data={[
                 {icon: <Search/>, text: '搜索'},
                 {icon: <Off/>, text: '退出'},
                 {icon: <Delete/>, text: '删除'}
             ]}
             onClick={handleClick}
/>
`;

export const btnGroupSize = `
import ButtonGroup from '@para-ui/core/ButtonGroup';
import Search from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

const handleClick = (data: any, evt: any) => {
    console.log('btn group click::::', data, evt);
};

<ButtonGroup showToolTip={true}
             data={[
                 {icon: <Search/>, text: '搜索'},
                 {icon: <Off/>, text: '退出'},
                 {icon: <Delete/>, text: '删除'}
             ]}
             onClick={handleClick}
/>
<ButtonGroup showToolTip={true}
             data={[
                 {icon: <Search/>, text: '搜索', size: 'medium'},
                 {icon: <Off/>, text: '退出', size: 'medium'},
                 {icon: <Delete/>, text: '删除', size: 'medium'}
             ]}
             onClick={handleClick}
/>
<ButtonGroup showToolTip={true}
             data={[
                 {icon: <Search/>, text: '搜索', size: 'small'},
                 {icon: <Off/>, text: '退出', size: 'small'},
                 {icon: <Delete/>, text: '删除', size: 'small'}
             ]}
             onClick={handleClick}
/>
`;

export const splitBtnGroup = `
import ButtonGroup from '@para-ui/core/ButtonGroup';
import Search from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

<ButtonGroup mode={'iconSplit'}
             showToolTip={true}
             data={[
                 {icon: <Search/>, text: '搜索'},
                 {icon: <Off/>, text: '退出'},
                 {icon: <Delete/>, text: '删除'}
             ]}
/>
`;

export const textBtnGroup = `
import ButtonGroup from '@para-ui/core/ButtonGroup';
import Search from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

<ButtonGroup mode={'text'}
             data={[
                 {icon: <Search/>, text: '搜索'},
                 {icon: <Off/>, text: '退出'},
                 {icon: <Delete/>, text: '删除'}
             ]}
/>
`;

export const disabledGroup = `
import ButtonGroup from '@para-ui/core/ButtonGroup';
import Search from "@para-ui/icons/Search";
import Off from "@para-ui/icons/Off";
import Delete from "@para-ui/icons/Delete";

<ButtonGroup disabled
             data={[
                 {icon: <Search/>, text: '搜索'},
                 {icon: <Off/>, text: '退出'},
                 {icon: <Delete/>, text: '删除'}
             ]}
/>
`;


