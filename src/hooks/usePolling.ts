import { useState, useEffect, useRef, useCallback } from 'react';

export function usePolling(callback: () => void, interval: number, immediate = false) {
    const [isPolling, setIsPolling] = useState(false);
    const intervalIdRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const stopPolling = useCallback(() => {
        if (intervalIdRef.current) {
            clearInterval(intervalIdRef.current);
            intervalIdRef.current = null;
        }
        setIsPolling(false);
    }, []);

    const startPolling = useCallback(() => {
        // Prevent multiple intervals
        if (intervalIdRef.current) return;

        setIsPolling(true);
        if (immediate) {
            callback();
        }
        intervalIdRef.current = setInterval(() => {
            callback();
        }, interval);
    }, [callback, interval, immediate]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            stopPolling();
        };
    }, [stopPolling]);

    return { isPolling, startPolling, stopPolling };
}
