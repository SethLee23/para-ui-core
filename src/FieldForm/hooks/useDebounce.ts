import React, { useState, useEffect } from 'react';

export default function useDebounce<T>(value: T[]): T[] {
    const [cacheValue, setCacheValue] = useState(value);

    useEffect(() => {
        const timeout = setTimeout(
            () => {
                setCacheValue(value);
            },
            value.length ? 0 : 10
        );

        return () => {
            clearTimeout(timeout);
        };
    }, [value]);

    return cacheValue;
}
