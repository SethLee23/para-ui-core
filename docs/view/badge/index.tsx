import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Title from "../../components/title";
import Badge from 'src/Badge';
import {basicBadge} from "./codeString";
import APITable from "../../components/apiTable";
import apiData from "./api";
import './index.scss';

const ParaBadge: FunctionComponent = () => {
    return (
        <div className={'paraui-badge-demo'}>
            <Title name={'消息角标'}>代码演示</Title>
            <CodeBox
                code={basicBadge}
                components={{Badge}}
                title={'基本'}
                description={'基本。'}
            >
                <>
                    <Badge>
                        <div style={{
                            width: '32px',
                            height: '32px',
                            background: 'rgba(46,101,230,0.1)',
                            borderRadius: '4px'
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
                    <Badge offset={[0, 10]}>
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
            </CodeBox>
            <APITable data={apiData} />
        </div>
    )
}

export default ParaBadge;
