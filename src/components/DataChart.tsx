import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { HardwareData } from '../hooks/useHardwareData';

interface DataChartProps {
    data: HardwareData[];
}

export const DataChart: React.FC<DataChartProps> = ({ data }) => {
    return (
        <div className="glass-panel chart-container">
            <div className="metric-header" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)' }}>PM2.5 & AQI Trend</h3>
            </div>
            <div style={{ width: '100%', height: 'calc(100% - 2.5rem)' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorPm25" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis
                            dataKey="timestamp"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--panel-bg)',
                                borderColor: 'var(--panel-border)',
                                backdropFilter: 'blur(12px)',
                                borderRadius: '8px',
                                color: 'var(--text-primary)'
                            }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="pm25"
                            stroke="#ef4444"
                            fillOpacity={1}
                            fill="url(#colorPm25)"
                            name="PM2.5 (μg/m³)"
                            strokeWidth={2}
                        />
                        <Area
                            type="monotone"
                            dataKey="aqi"
                            stroke="#3b82f6"
                            fillOpacity={1}
                            fill="url(#colorAqi)"
                            name="AQI"
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
