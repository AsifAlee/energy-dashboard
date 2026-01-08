import { useEffect, useCallback } from 'react';
import ReactECharts from 'echarts-for-react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchLivePower, startPolling, stopPolling } from '../features/powerSlice';
import { usePolling } from '../hooks/usePolling';
import '../styles/LivePowerChart.css';

export function LivePowerChart() {
    const dispatch = useAppDispatch();
    const { chartData, isPolling, currentPower } = useAppSelector((state) => state.power);

    const pollAction = useCallback(() => {
        dispatch(fetchLivePower());
    }, [dispatch]);

    // Use the custom hook to manage interval
    const { startPolling: startHookPolling, stopPolling: stopHookPolling } = usePolling(pollAction, 60000, true);

    // Sync Redux state with hook actions
    // The hook manages the interval. The buttons should call hook methods AND dispatch state updates if needed.
    // Actually, the requirements say "Exposes start/stop... stopPolling() must clear the interval".
    // The Slice also has isPolling state. I should sync them.
    // When user clicks Start: dispatch(startPolling()), hook.startPolling().

    const handleStart = () => {
        dispatch(startPolling());
        startHookPolling();
    };

    const handleStop = () => {
        dispatch(stopPolling());
        stopHookPolling();
    };

    // Auto-start polling on mount
    useEffect(() => {
        handleStart();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Chart Option
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
        },
        legend: {
            data: ['Active Power', 'Reactive Power'],
            textStyle: { color: '#ffffff' },
            top: 0,
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: 60,
            containLabel: true,
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: chartData.map((d) => new Date(d.timestamp).toLocaleTimeString()),
            axisLine: { lineStyle: { color: '#ffffff' } },
            axisLabel: { color: '#cccccc' },
        },
        yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#ffffff' } },
            splitLine: { lineStyle: { color: '#333333' } },
            axisLabel: { color: '#cccccc' },
        },
        series: [
            {
                name: 'Active Power',
                type: 'line',
                showSymbol: false,
                data: chartData.map((d) => d.active),
                itemStyle: { color: '#ff4d4f' }, // Red
                lineStyle: { width: 3 },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: 'rgba(255, 77, 79, 0.5)' },
                            { offset: 1, color: 'rgba(255, 77, 79, 0)' }
                        ]
                    }
                },
                smooth: true,
            },
            {
                name: 'Reactive Power',
                type: 'line',
                showSymbol: false,
                data: chartData.map((d) => d.reactive),
                itemStyle: { color: '#40a9ff' }, // Blueish
                lineStyle: { width: 2, type: 'dashed' },
                smooth: true,
            },
        ],
        animationDuration: 500,
    };

    return (
        <div className="live-power-container">
            <div className="chart-header">
                <h3>Live Power Flow</h3>
                <div className="power-stats">
                    <div className="stat-item">
                        <span className="label">Active:</span>
                        <span className="value">{currentPower.active.toFixed(2)} kW</span>
                    </div>
                    <div className="stat-item">
                        <span className="label">Reactive:</span>
                        <span className="value">{currentPower.reactive.toFixed(2)} kVAR</span>
                    </div>
                </div>
            </div>

            <div className="chart-wrapper">
                <ReactECharts
                    option={option}
                    style={{ height: '350px', width: '100%' }}
                    opts={{ renderer: 'svg' }}
                />
            </div>

            <div className="chart-controls">
                <button
                    className={`control-btn start ${isPolling ? 'active' : ''}`}
                    onClick={handleStart}
                    disabled={isPolling}
                >
                    Start Monitoring
                </button>
                <button
                    className={`control-btn stop ${!isPolling ? 'active' : ''}`}
                    onClick={handleStop}
                    disabled={!isPolling}
                >
                    Stop Monitoring
                </button>
            </div>
        </div>
    );
}
