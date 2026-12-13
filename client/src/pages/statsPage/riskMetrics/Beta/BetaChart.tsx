import ReactECharts from "echarts-for-react";
import type { EChartsOption, SeriesOption } from "echarts";
import { useTheme } from "@mui/material/styles";
import dayjs from "dayjs";
import type { DailyReturnsItem } from "../Volatility/deriveDailyReturns";
import type { BetaResult } from "./deriveBeta";

interface BetaChartProps {
    returns: DailyReturnsItem[];
    result: BetaResult;
}

const pct = (v: number) => Number((v * 100).toFixed(3));

export default function BetaChart({ returns, result }: BetaChartProps) {
    const theme = useTheme();
    const dots = theme.palette.primary.main;
    const fit = theme.palette.warning.main;
    const muted = theme.palette.text.disabled;

    const xs = returns.map((r) => r.tasi);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);

    const fitLine = (x: number) => result.intercept + result.beta * x;

    const scatterSeries: SeriesOption = {
        name: "Trading days",
        type: "scatter",
        symbolSize: 10,
        color: dots,
        itemStyle: { color: dots, opacity: 0.85 },
        data: returns.map((r) => [pct(r.tasi), pct(r.portfolio), dayjs(r.date).format("D MMM")]),
        markLine: {
            silent: true,
            symbol: "none",
            label: { show: false },
            lineStyle: { color: muted, opacity: 0.5, width: 1 },
            data: [{ xAxis: 0 }, { yAxis: 0 }],
        },
    };

    const fitSeries: SeriesOption = {
        name: "You",
        type: "line",
        silent: true,
        symbol: "none",
        color: fit,
        lineStyle: { color: fit, width: 2.5 },
        endLabel: {
            show: true,
            formatter: `You (${result.beta.toFixed(2)})`,
            color: fit,
            fontWeight: "bold",
        },
        data: [
            [pct(minX), pct(fitLine(minX))],
            [pct(maxX), pct(fitLine(maxX))],
        ],
    };

    const marketSeries: SeriesOption = {
        name: "TASI",
        type: "line",
        silent: true,
        symbol: "none",
        color: muted,
        lineStyle: { color: muted, width: 1.5, type: "dashed" },
        endLabel: {
            show: true,
            formatter: "TASI (1.00)",
            color: theme.palette.text.secondary,
        },
        data: [
            [pct(minX), pct(minX)],
            [pct(maxX), pct(maxX)],
        ],
    };

    const option: EChartsOption = {
        grid: { top: 20, left: 60, right: 100, bottom: 50 },
        tooltip: {
            trigger: "item",
            backgroundColor: theme.palette.background.paper,
            borderColor: theme.palette.divider,
            textStyle: { color: theme.palette.text.primary },
            formatter: (params) => {
                const p = Array.isArray(params) ? params[0] : params;
                const [x, y, date] = p.value as unknown as [number, number, string];
                return `${date}<br/>TASI: ${x.toFixed(2)}%<br/>You: ${y.toFixed(2)}%`;
            },
        },
        xAxis: {
            type: "value",
            name: "TASI that day",
            nameLocation: "middle",
            nameGap: 30,
            nameTextStyle: { color: theme.palette.text.secondary },
            axisLabel: { color: theme.palette.text.secondary, formatter: (v: number) => `${v}%` },
            axisLine: { onZero: false },
            splitLine: { show: false },
        },
        yAxis: {
            type: "value",
            name: "Your portfolio that day",
            nameLocation: "middle",
            nameGap: 42,
            nameTextStyle: { color: theme.palette.text.secondary },
            axisLabel: { color: theme.palette.text.secondary, formatter: (v: number) => `${v}%` },
            axisLine: { onZero: false },
            splitLine: { show: false },
        },
        series: [scatterSeries, fitSeries, marketSeries],
    };

    return <ReactECharts option={option} style={{ height: 340, width: "100%" }} />;
}