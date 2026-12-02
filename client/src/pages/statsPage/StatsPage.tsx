import { Stack } from "@mui/material";
import StatsPageContainer from "./StatsPageContainer";
import { deriveDailyReturns } from "./riskMetrics/Volatility/deriveDailyReturns";
import { useSnapshots } from "../../context/useSnapshots";
import { deriveVolatility } from "./riskMetrics/Volatility/deriveVolatility";

export default function StatsPage() {
    const snapshots = useSnapshots();
    const returns = deriveDailyReturns(snapshots);
    console.log(returns.length, returns);
    console.log(deriveVolatility(returns));
    return (
        <Stack>
            <StatsPageContainer />
        </Stack>
    )
}