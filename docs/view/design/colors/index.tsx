import React, {FunctionComponent, useState, useRef, useContext, useEffect} from "react";
import colors from '../../../assets/colors.png'
import './index.scss';

const Header = (props: {subText: string, text: string}) => {
    const {subText = "Para color", text = "主题色"} = props
    return (
        <div className={'paraui-doc-header'}>
            <div className={"title-subtext"}>{subText}</div>
            <div className={"title-text"}>{text}</div>
        </div>
    )
}

//色卡
const Colors: FunctionComponent = () => {


    return (
        <div className={"paraui-colors-list"}>
            {/*<h1>新色卡</h1>*/}
            <img src={colors} style={{width: '100%'}}/>
            {/*<div>说明：开发中所有色彩命名前均有字母“N”作为前缀，以在代码中区分新旧色卡（如：T1 - NT1）</div>*/}
            {/*<Header subText={'Para color'} text={'主题色'}/>*/}
        </div>
    );
};

export default Colors;
