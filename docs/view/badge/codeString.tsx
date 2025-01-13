/**
* @author linhd
* @date 2023/10/23 14:47
* @description 消息角标
*/
export const basicBadge = `
import Badge from '@para-ui/core/Badge';

return (
    <>
        <Badge sign={null}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px'
            }}></div>
        </Badge>
        <Badge>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <Badge offset={[0, 10]}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <Badge sign={9}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <Badge sign={99}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <Badge sign={999}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <Badge sign={9999}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <Badge sign={'HOT'}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <br/>
        <br/>
        <Badge sign={9} backgroundColor={'rgba(19,191,76,1)'}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
            }}></div>
        </Badge>
        <Badge sign={99} backgroundColor={'rgba(255,147,38,1)'}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <Badge sign={999} backgroundColor={'rgba(234,236,241,1)'} color={'rgba(92,101,115,1)'}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
                marginLeft: '20px'
            }}></div>
        </Badge>
        <br/>
        <br/>
        <Badge sign={999} placement={'top-left'}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px'
            }}></div>
        </Badge>
        <br/>
        <br/>
        <Badge sign={999} placement={'top-right'}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
            }}></div>
        </Badge>
        <br/>
        <br/>
        <Badge sign={999} placement={'bottom-left'}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px',
            }}></div>
        </Badge>
        <br/>
        <br/>
        <Badge sign={999} placement={'bottom-right'}>
            <div style={{
                width: '32px',
                height: '32px',
                background: 'rgba(46,101,230,0.1)',
                borderRadius: '4px'
            }}></div>
        </Badge>
    </>
)
`;
