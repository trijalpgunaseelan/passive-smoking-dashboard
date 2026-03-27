import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
    title: string;
    value: number | string;
    unit?: string;
    icon: LucideIcon;
    status?: 'success' | 'warning' | 'danger' | 'info';
    trend?: number; // percentage change
}

export const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    unit,
    icon: Icon,
    status = 'info',
    trend
}) => {
    const getStatusColor = () => {
        switch (status) {
            case 'success': return 'var(--color-success)';
            case 'warning': return 'var(--color-warning)';
            case 'danger': return 'var(--color-danger)';
            default: return 'var(--color-info)';
        }
    };

    return (
        <div className="glass-panel metric-card">
            <div className="metric-header">
                <span>{title}</span>
                <Icon size={20} color={getStatusColor()} />
            </div>

            <div className="metric-value-container">
                <span className="metric-value" style={{ color: getStatusColor() }}>
                    {value}
                </span>
                {unit && <span className="metric-unit">{unit}</span>}
            </div>

            {trend !== undefined && (
                <div className="metric-footer">
                    <span style={{ color: trend > 0 ? 'var(--color-danger)' : 'var(--color-success)' }}>
                        {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
                    </span>
                    <span style={{ color: 'var(--text-secondary)' }}>vs last hour</span>
                </div>
            )}
        </div>
    );
};
