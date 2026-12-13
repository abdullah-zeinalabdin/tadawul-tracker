import type { SnapshotData } from "../../../../context/useSnapshots";
import { DAY_MS } from "../constants";

export interface DailyReturnsItem {
    date: string,
    portfolio: number,
    tasi: number
}

function isConsecutiveTradingDay(prevDate: string, currentDate: string): boolean {
    const prev = new Date(prevDate);
    const gapDays = Math.round((new Date(currentDate).getTime() - prev.getTime()) / DAY_MS);

    if (gapDays === 1) return true;

    if (gapDays === 3 && prev.getUTCDay() === 4) return true;

    return false;
}

export function deriveDailyReturns(snapshots: SnapshotData[]): DailyReturnsItem[] {
    const sortedSnapshots = [...snapshots].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const dailyReturns: DailyReturnsItem[] = [];
    for (let i = 1; i < sortedSnapshots.length; i++) {
        const prev = sortedSnapshots[i - 1];
        const current = sortedSnapshots[i];

        if (!isConsecutiveTradingDay(prev.date, current.date)) continue;

        const prevValue = prev.totalCostBasis + prev.unrealizedPL;
        if (prevValue <= 0 || prev.tasiValue <= 0) continue;

        const portfolio = (current.unrealizedPL - prev.unrealizedPL) / prevValue;
        const tasi = current.tasiValue / prev.tasiValue - 1;

        dailyReturns.push({ date: current.date, portfolio, tasi });
    }

    return dailyReturns;
}