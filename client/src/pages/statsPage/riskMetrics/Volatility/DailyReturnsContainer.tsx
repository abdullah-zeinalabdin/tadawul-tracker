import { Stack, Typography, useTheme } from "@mui/material";
import { widgetsBaseStyles } from "../../../../styles/sxStyles";
import { useMemo } from "react";
import { useSnapshots } from "../../../../context/useSnapshots";
import { deriveVolatility } from "./deriveVolatility";
import { deriveDailyReturns } from "./deriveDailyReturns";
import DailyReturnsChart from "./DailyReturnsChart";

export default function DailyReturnsContainer() {
    const theme = useTheme();
    const snapshots = useSnapshots();

    const returns = useMemo(() => deriveDailyReturns(snapshots), [snapshots]);
    const volatility = useMemo(() => deriveVolatility(returns), [returns]);

    return (
        <Stack sx={widgetsBaseStyles(theme)} spacing={2}>
            <Typography variant="h2">Daily Returns</Typography>

            {volatility ? (
                <>
                    <Typography variant="body2" color="text.secondary">
                        Colored bars are your portfolio, gray bars are TASI. Your typical daily swing is about ±{(volatility.daily * 100).toFixed(2)}%.
                    </Typography>
                    <DailyReturnsChart returns={returns} />
                </>
            ) : (
                <Typography color="text.secondary">
                    Not enough data yet ({returns.length} trading days so far).
                </Typography>
            )}
        </Stack>
    );
}