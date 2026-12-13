import { MIN_RETURNS } from "../constants";
import type { DailyReturnsItem } from "../Volatility/deriveDailyReturns";

export interface BetaResult {
    beta: number,
    intercept: number,
    correlation: number,
    count: number
}

export function deriveBeta(returns: DailyReturnsItem[]): BetaResult | null {
    if (returns.length < MIN_RETURNS) {
        return null;
    }

    const x = returns.map((r) => r.tasi);
    const y = returns.map((r) => r.portfolio);
    const n = x.length;

    const meanX = x.reduce((sum, v) => sum + v, 0) / n;
    const meanY = y.reduce((sum, v) => sum + v, 0) / n;

    let sumXY = 0;
    let sumXX = 0;
    let sumYY = 0;

    for (let i = 0; i < n; i++) {
        const dx = x[i] - meanX;
        const dy = y[i] - meanY;
        sumXY += dx * dy;
        sumXX += dx * dx;
        sumYY += dy * dy;
    }

    if (sumXX === 0 || sumYY === 0) {
        return null;
    }

    const beta = sumXY / sumXX;
    const intercept = meanY - beta * meanX;
    const correlation = sumXY / Math.sqrt(sumXX * sumYY);

    return { beta, intercept, correlation, count: n };
}