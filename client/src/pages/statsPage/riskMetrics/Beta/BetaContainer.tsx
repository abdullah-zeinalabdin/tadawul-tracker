import { Stack, Typography, useTheme } from "@mui/material";
import { widgetsBaseStyles } from "../../../../styles/sxStyles";
import { useMemo } from "react";
import { useSnapshots } from "../../../../context/useSnapshots";
import { deriveDailyReturns } from "../Volatility/deriveDailyReturns";
import { deriveBeta } from "./deriveBeta";
import BetaChart from "./BetaChart";
import InfoTip from "../../../../shared/InfoTip";
import { betaTip } from "../tips";

export default function BetaContainer() {
    const theme = useTheme();
    const snapshots = useSnapshots();

    const returns = useMemo(() => deriveDailyReturns(snapshots), [snapshots]);
    const beta = useMemo(() => deriveBeta(returns), [returns]);

    return (
        <Stack sx={widgetsBaseStyles(theme)} spacing={2}>
            <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
                <Typography variant="h2">Market Senstivity (Beta)</Typography>
                <InfoTip {...betaTip(beta?.beta)} />
            </Stack>

            {beta ? ( <BetaChart returns={returns} result={beta} /> ) : 
            ( <Typography color="text.secondary">Not enough data yet ({returns.length} trading days so far).</Typography>)}
        </Stack>
    );
}