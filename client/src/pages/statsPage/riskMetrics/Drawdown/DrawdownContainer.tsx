import { Stack, Typography, useTheme } from "@mui/material";
import { widgetsBaseStyles } from "../../../../styles/sxStyles";
import DrawdownChart from "./DrawdownChart";
import { useMemo } from "react";
import { useSnapshots } from "../../../../context/useSnapshots";
import { deriveDailyReturns } from "../Volatility/deriveDailyReturns";
import { deriveDrawdown } from "./deriveDrawdown";

export default function DrawdownContainer() {
    const theme = useTheme();
    const snapshots = useSnapshots();

    const returns = useMemo(() => deriveDailyReturns(snapshots), [snapshots]);
    const drawdown = useMemo(() => deriveDrawdown(returns), [returns]);
    const tasiDrawdown = useMemo(() => deriveDrawdown(returns, "tasi"), [returns]);

    return (
        <Stack sx={widgetsBaseStyles(theme)} spacing={2}>
            <Typography variant="h2">Max Drawdown</Typography>
            {drawdown ? (
                <DrawdownChart portfolio={drawdown.series} tasi={tasiDrawdown?.series} />
            ) : (
                <Typography color="text.secondary">
                    Not enough data yet ({returns.length} trading days so far).
                </Typography>
            )}
        </Stack>
    );
}