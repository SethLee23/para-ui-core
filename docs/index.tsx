import 'react-app-polyfill/ie11';
import 'core-js';
import React from "react";
import ReactDOM from "react-dom";
import {SnackSDK} from '@para-snack/core';
import {Context} from '@paraview/lib';
import App from "./App";

import './styles/index.scss';

/* @dynamic debug */

/* @dynamic end */

/* @dynamic version */
window.ParaWeb = {name:'@para-ui/core',version: '3.0.1', env: '', buildTime: '2022/8/10 下午3:23:06'}
/* @dynamic end */

const init = async (debug: Array<string> = []) => {
    /* @dynamic Debugger */
    await Context.load();
    /* @dynamic end */

    const sdk = new SnackSDK({
        service: Context.get('snackbar'),
        importMaps: {
            'react': React,
            'react-dom': ReactDOM
        },
        runtime: true
    });

    ReactDOM.render(
        <App sdk={sdk}/>,
        document.getElementById('root')
    );
};

/* @dynamic init */
init();
/* @dynamic end */
