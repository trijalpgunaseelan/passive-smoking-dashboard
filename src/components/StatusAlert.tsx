import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface StatusAlertProps {
    isSmokeDetected: boolean;
}

export const StatusAlert: React.FC<StatusAlertProps> = ({ isSmokeDetected }) => {
    if (isSmokeDetected) {
        return (
            <div className="status-badge alert">
                <AlertTriangle size={18} />
                <span>CRITICAL: Active Smoke Detected</span>
            </div>
        );
    }

    return (
        <div className="status-badge">
            <CheckCircle2 size={18} />
            <span>Air Quality Optimal (No Active Smoke)</span>
        </div>
    );
};
