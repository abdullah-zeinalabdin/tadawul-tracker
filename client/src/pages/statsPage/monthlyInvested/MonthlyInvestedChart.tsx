// MonthlyInvestedChart.tsx
import { Stack } from "@mui/material";
import ReactECharts from 'echarts-for-react';
import type { MonthlyInvested } from "./deriveMonthlyInvested";

interface Props {
    data: MonthlyInvested[];
}

export default function MonthlyInvestedChart({ data }: Props) {
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: '#171717',
            borderColor: '#222222',
            textStyle: { color: '#e2e8f0' },
            valueFormatter: (value: number) => `${value.toFixed(2)} SAR`,
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '5%',
            containLabel: true,
        },
        xAxis: {
            type: 'category',
            data: data.map((item) => item.month),
            axisLabel: { color: '#e2e8f0' },
            axisLine: { lineStyle: { color: '#222222' } },
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                formatter: (value: number) => `${value}`,
                color: '#94a3b8',
            },
            splitLine: { lineStyle: { color: '#222222' } },
        },
        series: [
            {
                type: 'bar',
                data: data.map((item) => ({
                    value: Number(item.netInvested.toFixed(2)),
                    itemStyle: {
                        color: item.netInvested >= 0 ? '#22C55E' : '#EF4444',
                        borderRadius: [4, 4, 0, 0],
                    },
                })),
                barWidth: '40%',
            },
        ],
    };

    return (
        <Stack>
            <ReactECharts option={option} style={{ height: '320px', width: '100%' }} />
        </Stack>
    );
}