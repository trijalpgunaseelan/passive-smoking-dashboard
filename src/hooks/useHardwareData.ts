import { useState, useEffect } from 'react';

export interface HardwareData {
    pm25: number;
    pm10: number;
    aqi: number;
    co: number;
    temperature: number;
    humidity: number;
    smokeDetected: boolean;
    timestamp: string;
}

// Generate realistic looking fluctuations
const jitter = (val: number, maxVariance: number) => {
    const variance = (Math.random() * maxVariance * 2) - maxVariance;
    return Math.max(0, val + variance);
};

export function useHardwareData() {
    const [data, setData] = useState<HardwareData>({
        pm25: 12.5,
        pm10: 24.0,
        aqi: 45,
        co: 0.8,
        temperature: 22.5,
        humidity: 45.0,
        smokeDetected: false,
        timestamp: new Date().toLocaleTimeString(),
    });

    const [history, setHistory] = useState<HardwareData[]>([data]);

    useEffect(() => {
        const interval = setInterval(() => {
            setData((prev) => {
                // Randomly simulate a smoke event (e.g., someone lights a cigarette)
                const isSmokeEvent = Math.random() > 0.95 || (prev.smokeDetected && Math.random() > 0.3);

                const newPm25 = isSmokeEvent
                    ? Math.min(500, prev.pm25 + Math.random() * 50 + 10)
                    : jitter(Math.max(10, prev.pm25 - 5), 2);

                const newPm10 = isSmokeEvent
                    ? Math.min(600, prev.pm10 + Math.random() * 60 + 15)
                    : jitter(Math.max(20, prev.pm10 - 8), 3);

                const newCo = isSmokeEvent
                    ? Math.min(50, prev.co + Math.random() * 2 + 0.5)
                    : jitter(Math.max(0.5, prev.co - 0.2), 0.1);

                // Simplified AQI calculation based roughly on PM2.5
                const newAqi = Math.round(newPm25 * 3.5);

                const newData = {
                    pm25: Number(newPm25.toFixed(1)),
                    pm10: Number(newPm10.toFixed(1)),
                    aqi: newAqi,
                    co: Number(newCo.toFixed(2)),
                    temperature: Number(jitter(prev.temperature, 0.1).toFixed(1)),
                    humidity: Number(jitter(prev.humidity, 0.5).toFixed(1)),
                    smokeDetected: isSmokeEvent && newPm25 > 35,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                };

                setHistory((prevHistory) => {
                    const newHistory = [...prevHistory, newData];
                    if (newHistory.length > 20) newHistory.shift(); // Keep last 20 data points
                    return newHistory;
                });

                // Toggle global smoke alert class
                if (newData.smokeDetected) {
                    document.body.classList.add('smoke-alert');
                } else {
                    document.body.classList.remove('smoke-alert');
                }

                return newData;
            });
        }, 2500); // Update every 2.5 seconds

        return () => {
            clearInterval(interval);
            document.body.classList.remove('smoke-alert');
        };
    }, []);

    return { data, history };
}
