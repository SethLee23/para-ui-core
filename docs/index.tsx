import React from "react";
import ReactDOM from "react-dom";
import {SnackSDK} from '@para-snack/core';
import {Context} from '@paraview/lib';
import App from "./App";

// import '@para-ui/core/style.css';
import './styles/index.scss';

/* @dynamic debug */

/* @dynamic end */

/* @dynamic version */
window.ParaWeb = {name:'@para-ui/core',version: '2.1.16', env: '', buildTime: '3/23/2022, 4:14:18 PM'}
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
