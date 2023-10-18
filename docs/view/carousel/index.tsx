import React, {FunctionComponent} from 'react';
import CodeBox from '../../components/codeBox';
import Carousel from 'src/Carousel';
import RadioGroup from 'src/RadioGroup';
import Button from 'src/Button';
import APITable from '../../components/apiTable';
import Title from '../../components/title';
import {basicCarousel, carouselPosition, autoplayCarousel, effectCarousel, methodCarousel, arrowsCarousel} from './codeString';
import apiData from './api';
import './index.scss';

//carousel
const ParaCarousel: FunctionComponent = () => {
    const [dotPosition, setDotPosition] = React.useState<any>('top');
    const carouselRef = React.useRef<any>();
    const contentStyle: any = {
        height: '160px',
        color: '#fff',
        lineHeight: '160px',
        textAlign: 'center',
        background: '#223666'
    };

    const onBeforeChange = (a: number, b: number) => {
        console.log('onBeforeChange:::', a, b);
    };

    const onAfterChange = (a: number) => {
        console.log('onAfterChange:::', a);
    };

    const onPositionChange = (value: string) => {
        setDotPosition(value);
    };

    const previous = () => {
        carouselRef.current.prev();
    };
    const next = () => {
        carouselRef.current.next();
    };
    const play = () => {
        carouselRef.current.play();
    };
    const pause = () => {
        carouselRef.current.pause();
    };

    return (
        <div className={'paraui-carousel-demo'}>
            <Title name={'走马灯'}>代码演示</Title>
            <CodeBox components={{Carousel,RadioGroup,Button}} code={basicCarousel} title={'基本'} description={'最简单的用法。'}>
                <Carousel beforeChange={onBeforeChange} afterChange={onAfterChange}>
                    <div>
                        <h3 style={contentStyle}>1</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>2</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>3</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>4</h3>
                    </div>
                </Carousel>
            </CodeBox>
            <CodeBox components={{Carousel,RadioGroup,Button}} code={carouselPosition} title={'位置'} description={'位置有4个方向。'}>
                <RadioGroup
                    list={[
                        {
                            label: 'top',
                            name: 'top'
                        },
                        {
                            label: 'bottom',
                            name: 'bottom'
                        },
                        {
                            label: 'left',
                            name: 'left'
                        },
                        {
                            label: 'right',
                            name: 'right'
                        }
                    ]}
                    onChange={onPositionChange}
                    value={dotPosition}
                />
                <br/>
                <Carousel dotPosition={dotPosition}>
                    <div>
                        <h3 style={contentStyle}>1</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>2</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>3</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>4</h3>
                    </div>
                </Carousel>
            </CodeBox>
            <CodeBox components={{Carousel,RadioGroup,Button}} code={autoplayCarousel} title={'自动切换'} description={'定时切换下一张。'}>
                <Carousel autoplay>
                    <div>
                        <h3 style={contentStyle}>1</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>2</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>3</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>4</h3>
                    </div>
                </Carousel>
            </CodeBox>
            <CodeBox components={{Carousel,RadioGroup,Button}} code={effectCarousel} title={'渐显'} description={'切换效果为渐显。'}>
                <Carousel effect={'fade'}>
                    <div>
                        <h3 style={contentStyle}>1</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>2</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>3</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>4</h3>
                    </div>
                </Carousel>
            </CodeBox>
            <CodeBox components={{Carousel,RadioGroup,Button}} code={arrowsCarousel} title={'箭头'} description={'移入会显示箭头'}>
                <Carousel arrows>
                    <div>
                        <h3 style={contentStyle}>1</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>2</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>3</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>4</h3>
                    </div>
                </Carousel>
            </CodeBox>
            <CodeBox components={{Carousel,RadioGroup,Button}} code={methodCarousel} title={'方法'} description={'提供一些简单的方法。'}>
                <Carousel ref={carouselRef}>
                    <div>
                        <h3 style={contentStyle}>1</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>2</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>3</h3>
                    </div>
                    <div>
                        <h3 style={contentStyle}>4</h3>
                    </div>
                </Carousel>
                <div className={'btns'}>
                    <Button onClick={previous}>
                        Previous
                    </Button>
                    <Button onClick={next}>
                        Next
                    </Button>
                    <Button onClick={play}>
                        Play
                    </Button>
                    <Button onClick={pause}>
                        Pause
                    </Button>
                </div>
            </CodeBox>

            <APITable data={apiData} link={'https://react-slick.neostack.com/docs/api'}/>
        </div>
    );
};

export default ParaCarousel;
