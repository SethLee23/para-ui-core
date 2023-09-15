/**
 * @author lisq
 * @date 2023/8/22 17:05
 * @description FAQ
 */
import React from "react";
import './index.scss'

interface IFAQ {
    /** 问题 */
    question: string | React.ReactNode
    /** 回答 */
    answer: string | React.ReactNode
}

interface IFAQProps {
    /** 问题列表 */
    list?: IFAQ[]
}

export default (props: IFAQProps) => {
    return (
        <>
            <div className={'paraui-faq'}>
                <div className={'faq-title'}>FAQ</div>
                <div className={'faq-list'}>
                    {props.list?.map((item, index) => (
                        <div className={'faq-item'} key={index}>
                            <div className={'faq-question'}>{item.question}</div>
                            <div className={'faq-answer'}>{item.answer}</div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
