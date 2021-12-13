import React from "react";
import ReactDOM from "react-dom";
import {SnackSDK} from '@para-snack/core';
import App from "./App";

import '@para-ui/core/style.css';
import './styles/index.scss';

/* @dynamic debug */
import {Debugger, Context} from 'para-lib';
/* @dynamic end */

/* @dynamic version */
window.ParaWeb = {name:'@para-ui/editor',version: '0.0.1-alpha1', env: 'dev', buildTime: '12/13/2021, 10:03:26 AM'}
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
        <App sdk={sdk} />,
        document.getElementById('root')
    );
};

/* @dynamic init */
init(["http://192.168.7.27","http://192.168.3.1:10000","http://192.168.2.83:10000","http://10.10.2.48:10000"])
/* @dynamic end */
