/**
 * @author Hanz
 * @date 2022/2/9 下午5:54
 * @description
 */
export const basicCarousel = `
import Carousel from '@para-ui/core/Carousel';

const contentStyle: React.CSSProperties = {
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

return(
    <>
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
    </>
)
`;

export const carouselPosition = `
import Carousel from '@para-ui/core/Carousel';
import RadioGroup from '@para-ui/core/RadioGroup';

const [dotPosition, setDotPosition] = React.useState<any>('top');

const contentStyle: React.CSSProperties = {
    height: '160px',
    color: '#fff',
    lineHeight: '160px',
    textAlign: 'center',
    background: '#223666'
};

const onPositionChange = (value: string) => {
    setDotPosition(value);
};

return(
    <>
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
    </>
)
`;

export const autoplayCarousel = `
import Carousel from '@para-ui/core/Carousel';

const contentStyle: React.CSSProperties = {
    height: '160px',
    color: '#fff',
    lineHeight: '160px',
    textAlign: 'center',
    background: '#223666'
};

return(
    <>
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
    </>
)
`;

export const effectCarousel = `
import Carousel from '@para-ui/core/Carousel';

const contentStyle: React.CSSProperties = {
    height: '160px',
    color: '#fff',
    lineHeight: '160px',
    textAlign: 'center',
    background: '#223666'
};

return(
    <>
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
    </>
)
`;

export const arrowsCarousel = `
import Carousel from '@para-ui/core/Carousel';

const contentStyle: React.CSSProperties = {
    height: '160px',
    color: '#fff',
    lineHeight: '160px',
    textAlign: 'center',
    background: '#223666'
};

return(
    <>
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
    </>
)
`;

export const methodCarousel = `
import Carousel from '@para-ui/core/Carousel';
import Button from '@para-ui/core/Button';

const carouselRef = React.useRef<any>();

const contentStyle: React.CSSProperties = {
    height: '160px',
    color: '#fff',
    lineHeight: '160px',
    textAlign: 'center',
    background: '#223666'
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

return(
    <>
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
    </>
)
`;

