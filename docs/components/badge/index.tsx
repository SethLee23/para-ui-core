/**
 * @author lisq
 * @date 2023/8/22 15:19
 * @description 图标
 * https://shields.io/badges/static-badge
 */
import React from "react";

interface IBadge {
    /** badge的类名 */
    className?: string
    /** badge的类型 */
    type?: string
    /** badge的内容 */
    content?: string
    /** badge的颜色 */
    color?: string
    /** badge的样式 */
    style?: 'flat' | 'flat-square' | 'plastic' | 'for-the-badge' | 'social'
    /** badge的logo */
    logo?: string
    /** badge的logo颜色 */
    logoColor?: string
    /** badge的label */
    label?: string
    /** badge的label颜色 */
    labelColor?: string
    /** HTTP cache lifetime (rules are applied to infer a default value on a per-badge basis, any values specified below the default will be ignored). */
    cacheSeconds?: string
    /** badge的link */
    link?: string
}

export default (props: IBadge) => {
    const {type = 'dependencies', content, className, ...query} = props

    const buildQuery = (query: IBadge) => {
        let queryStr = '?'
        let defaultQuery: IBadge = {
            color: 'blue',
        }
        Object.keys(query).forEach((key, index) => {
            let k = key as keyof IBadge
            let val = query[k] || defaultQuery[k]
            if (!val) return
            if (index !== 0) queryStr += '&'
            queryStr += `${key}=${encodeURIComponent(val)}`
        })
        return queryStr
    }

    const buildUrl = (type: string, content: string, query: IBadge) => {
        // 替换 - 为 -- / 替换 _ 为 __  / 替换 空格 为 _
        const replacer = (text: string) => text.replace(/-/g, '--').replace(/_/g, '__').replace(/ /g, '_')
        return `https://img.shields.io/badge/${replacer(type)}-${replacer(content)}-blue` + `${buildQuery(query)}`
    }

    const onClick = () => {
        if (!query.link) return
        // 打开新页面 _blank
        window.open(query.link, '_blank')
    }


    return (
        <img
             className={`${className || ''}`}
             onClick={onClick}
             style={{margin: '28px 0 14px 0', cursor: 'pointer'}}
             src={buildUrl(type, content || '', query)}
             alt={content}/>
    )
}
