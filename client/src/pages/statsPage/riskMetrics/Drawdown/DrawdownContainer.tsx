import { Stack, Typography, useTheme } from "@mui/material";
import { widgetsBaseStyles } from "../../../../styles/sxStyles";
import DrawdownChart from "./DrawdownChart";
import { useMemo } from "react";
import { useSnapshots } from "../../../../context/useSnapshots";
import { deriveDailyReturns } from "../Volatility/deriveDailyReturns";
import { deriveDrawdown } from "./deriveDrawdown";
import InfoTip from "../../../../shared/InfoTip";
import { drawdownTip } from "../tips";

export default function DrawdownContainer() {
    const theme = useTheme();
    const snapshots = useSnapshots();

    const returns = useMemo(() => deriveDailyReturns(snapshots), [snapshots]);
    const drawdown = useMemo(() => deriveDrawdown(returns), [returns]);
    const tasiDrawdown = useMemo(() => deriveDrawdown(returns, "tasi"), [returns]);

    return (
        <Stack sx={widgetsBaseStyles(theme)} spacing={2}>
            <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
                <Typography variant="h2">Worst drop from a high (Max Drawdown)</Typography>
                <InfoTip {...drawdownTip(drawdown?.maxDrawdown, drawdown?.currentDrawdown)} />
            </Stack>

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