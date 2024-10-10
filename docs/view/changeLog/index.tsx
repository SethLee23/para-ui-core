import React, { useState, useEffect } from 'react';
import { marked } from 'marked';
import readmeContent from '../../../README.md';
import './index.scss';

const ChangeLog = () => {
    const [html, setHtml] = useState('');

    const parseMarkdown = async () => {
        const content = await marked.parse(readmeContent);
        setHtml(content);
    };

    useEffect(() => {
        parseMarkdown();
    }, []);

    return (
        <div className="change-log">
            <h1>更新日志</h1>
            <div
                className="change-log-content"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        </div>
    );
};

export default ChangeLog;
