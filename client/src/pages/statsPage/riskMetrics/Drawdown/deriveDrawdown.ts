import { MIN_RETURNS } from "../constants";
import type { DailyReturnsItem } from "../Volatility/deriveDailyReturns";

export interface DrawdownPoint {
    date: string,
    drawdown: number
}

export interface DrawdownResult {
    series: DrawdownPoint[],
    maxDrawdown: number,
    currentDrawdown: number,
    count: number
}

export function deriveDrawdown(returns: DailyReturnsItem[], field: "portfolio" | "tasi" = "portfolio"): DrawdownResult | null {
    if(returns.length < MIN_RETURNS) {
        return null;
    }

    let growth = 1;
    let peak = 1;
    let maxDrawdown = 0;
    const series: DrawdownPoint[] = [];

    returns.forEach((r) => {
        growth = growth * (1 + r[field]);
        if(growth > peak) peak = growth;
        const drawdown = growth / peak - 1;
        series.push({ date: r.date, drawdown });
        if(drawdown < maxDrawdown) maxDrawdown = drawdown;
    });

    const currentDrawdown = series[series.length - 1].drawdown;
    return { series, maxDrawdown, currentDrawdown, count: returns.length };
}