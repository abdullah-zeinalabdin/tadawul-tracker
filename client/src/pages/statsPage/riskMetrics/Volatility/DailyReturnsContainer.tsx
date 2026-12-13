import { Stack, Typography, useTheme } from "@mui/material";
import { widgetsBaseStyles } from "../../../../styles/sxStyles";
import { useMemo } from "react";
import { useSnapshots } from "../../../../context/useSnapshots";
import { deriveVolatility } from "./deriveVolatility";
import { deriveDailyReturns } from "./deriveDailyReturns";
import DailyReturnsChart from "./DailyReturnsChart";
import InfoTip from "../../../../shared/InfoTip";
import { dailyReturnsTip } from "../tips";

export default function DailyReturnsContainer() {
    const theme = useTheme();
    const snapshots = useSnapshots();

    const returns = useMemo(() => deriveDailyReturns(snapshots), [snapshots]);
    const volatility = useMemo(() => deriveVolatility(returns), [returns]);

    return (
        <Stack sx={widgetsBaseStyles(theme)} spacing={2}>
            <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
                <Typography variant="h2">Daily Swings (Volatility)</Typography>
                <InfoTip {...dailyReturnsTip(volatility?.daily)} />
            </Stack>

            {volatility ? (
                <>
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