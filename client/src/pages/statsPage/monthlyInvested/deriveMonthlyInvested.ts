import dayjs from "dayjs";
import type { Transaction } from "../../../context/types";

export interface MonthlyInvested {
    month: string,
    netInvested: number;
}

export const deriveMonthlyInvested = (transactions: Transaction[]): MonthlyInvested[] => {
    const grouped = transactions.reduce((acc, t) => {
        const monthKey = dayjs(t.date).format("YYYY-MM");
        const amount = t.numberOfShares * t.PPS;
        const signedAmount = t.side === "buy" ? amount : -amount;

        if(!acc[monthKey]) {
            acc[monthKey] = 0
        };

        acc[monthKey] += signedAmount;

        return acc;
    }, {} as Record<string, number>);

    const monthlyInvested = Object.entries(grouped)
    .map(([month, netInvested]) => ({ month, netInvested: netInvested as number }))
    .sort((a, b) => a.month.localeCompare(b.month));

    return monthlyInvested;
};