import React, {FunctionComponent} from 'react';
import Test from './example/Test';
import './index.scss';

interface Props {

}

const Home: FunctionComponent = (props: Props) => {

    return (
        <div className={'home'}>
            <Test />
        </div>
    )
}

export default Home;
