import { Activity, Wind, Cloud, Thermometer, Droplets, ShieldAlert } from 'lucide-react';
import { useHardwareData } from './hooks/useHardwareData';
import { MetricCard } from './components/MetricCard';
import { StatusAlert } from './components/StatusAlert';
import { DataChart } from './components/DataChart';

function App() {
  const { data, history } = useHardwareData();

  // Helper to determine status color based on value thresholds
  const getPmStatus = (val: number) => {
    if (val < 15) return 'success';
    if (val < 35) return 'warning';
    return 'danger';
  };

  const getAqiStatus = (val: number) => {
    if (val < 50) return 'success';
    if (val < 100) return 'warning';
    return 'danger';
  };

  const getCoStatus = (val: number) => {
    if (val < 2) return 'success';
    if (val < 9) return 'warning';
    return 'danger';
  };

  return (
    <div className="container">
      <header className="dashboard-header">
        <div>
          <h1 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>
            AeroSense Dashboard
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Real-time passive smoking & air quality monitoring
          </p>
        </div>
        <StatusAlert isSmokeDetected={data.smokeDetected} />
      </header>

      <main className="grid">
        {/* Top Metrics Row */}
        <div className="grid grid-cols-3">
          <MetricCard
            title="Air Quality Index (AQI)"
            value={data.aqi}
            icon={Activity}
            status={getAqiStatus(data.aqi)}
          />
          <MetricCard
            title="PM2.5 Particles"
            value={data.pm25}
            unit="μg/m³"
            icon={Wind}
            status={getPmStatus(data.pm25)}
          />
          <MetricCard
            title="PM10 Particles"
            value={data.pm10}
            unit="μg/m³"
            icon={Cloud}
            status={getPmStatus(data.pm10)}
          />
        </div>

        {/* Middle Section: Chart and Secondary Metrics */}
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <DataChart data={history} />

          <div className="flex flex-col gap-4" style={{ gridColumn: 'span 1' }}>
            <MetricCard
              title="Carbon Monoxide (CO)"
              value={data.co}
              unit="ppm"
              icon={ShieldAlert}
              status={getCoStatus(data.co)}
            />
            <MetricCard
              title="Temperature"
              value={data.temperature}
              unit="°C"
              icon={Thermometer}
              status="info"
            />
            <MetricCard
              title="Humidity"
              value={data.humidity}
              unit="%"
              icon={Droplets}
              status="info"
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
