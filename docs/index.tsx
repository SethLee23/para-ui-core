import 'react-app-polyfill/ie11';
import 'core-js';
import React from "react";
import ReactDOM from "react-dom";
import {SnackSDK} from '@para-snack/core';
import {Context} from '@paraview/lib';
import App from "./App";

// import '@para-ui/core/style.css';
import './styles/index.scss';

/* @dynamic debug */

import Debugger from '@paraview/lib/debugger';/* @dynamic end */

/* @dynamic version */
window.ParaWeb = {name:'@para-ui/core',version: '2.1.26', env: 'dev', buildTime: '4/27/2022, 11:21:02 AM'}
/* @dynamic end */

const init = async (debug: Array<string> = []) => {
    /* @dynamic Debugger */
    await Debugger.init(debug);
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
init(["http://192.168.7.27","http://192.168.3.1:10000","http://192.168.2.83:10000","http://10.10.2.48:10000","http://10.10.2.252:5554"])
/* @dynamic end */
