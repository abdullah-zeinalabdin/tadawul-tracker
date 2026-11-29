import { Stack, Typography, useTheme } from "@mui/material";
import { widgetsBaseStyles } from "../../../styles/sxStyles";
import MonthlyInvestedChart from "./MonthlyInvestedChart";
import { useTransactions } from "../../../context/useTransactions";
import { useMemo } from "react";
import { deriveMonthlyInvested } from "./deriveMonthlyInvested";

export default function MonthlyInvestedContainer() {
    const theme = useTheme();

    const { transactions } = useTransactions();

    const chartData = useMemo(() => deriveMonthlyInvested(transactions), [transactions]);
    
    return (
        <Stack sx={widgetsBaseStyles(theme)} spacing={2}>
            <Typography variant="h2">Monthly Invested</Typography>
            <MonthlyInvestedChart data={chartData}/>
        </Stack>
    );
}