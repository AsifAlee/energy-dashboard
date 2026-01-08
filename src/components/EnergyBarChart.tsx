import ReactECharts from 'echarts-for-react';
import { useAppSelector } from '../app/hooks';

export function EnergyBarChart() {
    const { energyStats } = useAppSelector((state) => state.site);

    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' }
        },
        legend: {
            textStyle: { color: '#ffffff' },
            data: ['Solar', 'Grid']
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: energyStats.map(s => s.date),
            axisLine: { lineStyle: { color: '#ffffff' } },
            axisLabel: { color: '#cccccc' }
        },
        yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#ffffff' } },
            splitLine: { lineStyle: { color: '#333333' } },
            axisLabel: { color: '#cccccc' }
        },
        series: [
            {
                name: 'Solar',
                type: 'bar',
                stack: 'total',
                data: energyStats.map(s => s.solar),
                itemStyle: { color: '#e3b341' }
            },
            {
                name: 'Grid',
                type: 'bar',
                stack: 'total',
                data: energyStats.map(s => s.grid),
                itemStyle: { color: '#40a9ff' }
            }
        ]
    };

    return (
        <div style={{ height: '400px', width: '100%' }}>
            <ReactECharts
                option={option}
                style={{ height: '100%', width: '100%' }}
                opts={{ renderer: 'svg' }}
            />
        </div>
    );
}
