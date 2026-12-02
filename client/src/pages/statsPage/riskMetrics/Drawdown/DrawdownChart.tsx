import ReactECharts from "echarts-for-react";
import type { EChartsOption, SeriesOption } from "echarts";
import { useTheme, alpha } from "@mui/material/styles";
import dayjs from "dayjs";
import type { DrawdownPoint } from "./deriveDrawdown";

interface UnderwaterChartProps {
    portfolio: DrawdownPoint[];
    tasi?: DrawdownPoint[];
}

const toPercent = (d: number) => Number((d * 100).toFixed(3));

export default function DrawdownChart({ portfolio, tasi }: UnderwaterChartProps) {
    const theme = useTheme();
    const red = theme.palette.error.main;
    const muted = theme.palette.text.disabled;

    const hasDip = portfolio.some((p) => p.drawdown < 0);

    const portfolioSeries: SeriesOption = {
        name: "Portfolio",
        type: "line",
        data: portfolio.map((p) => toPercent(p.drawdown)),
        symbol: "circle",
        symbolSize: 6,
        lineStyle: { color: red, width: 2 },
        itemStyle: { color: red },
        areaStyle: {
            color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                    { offset: 0, color: alpha(red, 0.05) },
                    { offset: 1, color: alpha(red, 0.45) },
                ],
            },
        },
        markPoint: hasDip
            ? {
                symbol: "pin",
                symbolSize: 46,
                itemStyle: { color: red },
                label: {
                    color: "#fff",
                    fontSize: 10,
                    formatter: (params) => `${Number(params.value).toFixed(1)}%`,
                },
                data: [{ type: "min", name: "Max drawdown" }],
            }
            : undefined,
    };

    const tasiSeries: SeriesOption[] = tasi
    ? [
        {
            name: "TASI",
            type: "line",
            data: tasi.map((p) => toPercent(p.drawdown)),
            symbol: "none",
            color: muted,
            lineStyle: { color: muted, width: 1.5, type: "dashed" },
            itemStyle: { color: muted },
            areaStyle: { color: alpha(muted, 0.05) },
        },
    ]
    : [];

    const option: EChartsOption = {
        grid: { top: tasi ? 40 : 20, left: 50, right: 20, bottom: 30 },
        legend: tasi
            ? {
                top: 0,
                data: ["Portfolio", "TASI"],
                textStyle: { color: theme.palette.text.secondary },
            }
            : undefined,
            tooltip: {
                trigger: "axis",
                backgroundColor: theme.palette.background.paper,
                borderColor: theme.palette.divider,
                textStyle: { color: theme.palette.text.primary },
                valueFormatter: (value) => `${Number(value).toFixed(2)}%`,
            },
        xAxis: {
            type: "category",
            data: portfolio.map((p) => dayjs(p.date).format("D MMM")),
            axisLabel: { color: theme.palette.text.secondary },
            axisTick: { show: false },
            axisLine: { lineStyle: { color: theme.palette.text.secondary } },
        },
        yAxis: {
            type: "value",
            max: 0,
            min: (value) => Math.min(value.min * 1.2, -0.5),
            axisLabel: {
                color: theme.palette.text.secondary,
                formatter: (value: number) => `${value}%`,
            },
            splitLine: { lineStyle: { type: "dashed", opacity: 0.12 } },
        },
        series: [portfolioSeries, ...tasiSeries],
    };

    return <ReactECharts option={option} style={{ height: 280, width: "100%" }} />;
}