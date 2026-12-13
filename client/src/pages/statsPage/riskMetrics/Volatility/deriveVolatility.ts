import { MIN_RETURNS, TRADING_DAYS } from "../constants";
import type { DailyReturnsItem } from "./deriveDailyReturns";

export interface VolatilityResult {
    daily: number,
    annualized: number,
    count: number
}

export function deriveVolatility(returns: DailyReturnsItem[]): VolatilityResult | null {
    if(returns.length < MIN_RETURNS) {
        return null;
    }

    const portfolioValues = returns.map((r) => r.portfolio);
    const n = portfolioValues.length;

    const mean = portfolioValues.reduce((sum, num) => sum + num, 0) / n;

    const squaredDistances = portfolioValues.map((v) => (v - mean) ** 2);
    const variance = squaredDistances.reduce((sum, d) => sum + d, 0) / (n - 1);

    const daily = Math.sqrt(variance);

    const annualized = daily * Math.sqrt(TRADING_DAYS);

    return { daily, annualized, count: n };
};