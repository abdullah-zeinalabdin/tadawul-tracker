import ReactECharts from "echarts-for-react";
import type { EChartsOption } from "echarts";
import { useTheme } from "@mui/material/styles";
import dayjs from "dayjs";
import type { DailyReturnsItem } from "./deriveDailyReturns";

interface DailyReturnsChartProps {
    returns: DailyReturnsItem[];
}

export default function DailyReturnsChart({ returns }: DailyReturnsChartProps) {
    const theme = useTheme();
    const green = theme.palette.success.main;
    const red = theme.palette.error.main;
    const muted = theme.palette.text.disabled;

    const option: EChartsOption = {
        grid: { top: 20, left: 50, right: 20, bottom: 30 },
        tooltip: {
            trigger: "axis",
            axisPointer: { type: "shadow" },
            valueFormatter: (value) => `${Number(value).toFixed(2)}%`,
        },
        xAxis: {
            type: "category",
            data: returns.map((r) => dayjs(r.date).format("D MMM")),
            axisLabel: { color: theme.palette.text.secondary },
            axisTick: { show: false },
            axisLine: { lineStyle: { color: theme.palette.text.secondary } },
        },
        yAxis: {
            type: "value",
            axisLabel: {
                color: theme.palette.text.secondary,
                formatter: (value: number) => `${value}%`,
            },
            splitLine: { lineStyle: { type: "dashed", opacity: 0.12 } },
        },
        series: [
            {
                name: "Portfolio",
                type: "bar",
                barMaxWidth: 28,
                data: returns.map((r) => ({
                    value: Number((r.portfolio * 100).toFixed(3)),
                    itemStyle: {
                        color: r.portfolio >= 0 ? green : red,
                        borderRadius: r.portfolio >= 0 ? [4, 4, 0, 0] : [0, 0, 4, 4],
                    },
                })),
            },
            {
                name: "TASI",
                type: "bar",
                barMaxWidth: 28,
                itemStyle: { color: muted, borderRadius: 4 },
                data: returns.map((r) => Number((r.tasi * 100).toFixed(3))),
            },
        ],
    };

    return <ReactECharts option={option} style={{ height: 280, width: "100%" }} />;
}