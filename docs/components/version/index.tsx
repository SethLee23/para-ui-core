import React, {FC} from 'react';

import './index.scss';

interface TitleProps {
    /**
     * npm包名
     */
    name?: string;
}

const Version: FC<TitleProps> = (props) => {
    const {name = window.ParaWeb.name} = props;
    const version = `https://img.shields.io/npm/v/${name}.svg?style=flat`;
    const project = `https://www.npmjs.com/package/${name}`;
    const openNpm = () => {
        window.open(project);
    }
    return (
        <img className={'npm-version'} src={version} onClick={openNpm}></img>
    );
};

export default Version;
