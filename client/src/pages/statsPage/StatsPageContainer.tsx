import { Grid, Stack } from "@mui/material";
import MainStatsCardContainer from "./mainStatsCard/MainStatsCardContainer";
import SectorAllocationContainer from "./sectorAllocation/SectorAllocationContainer";
import PerformanceAttributionContainer from "./performanceAttribution/PerformanceAttributionContainer";
import MonthlyInvestedContainer from "./monthlyInvested/MonthlyInvestedContainer";
import DailyReturnsContainer from "./riskMetrics/Volatility/DailyReturnsContainer";
import DrawdownContainer from "./riskMetrics/Drawdown/DrawdownContainer";
import BetaContainer from "./riskMetrics/Beta/BetaContainer";
export default function StatsPageContainer() {
    return (
        <Grid container spacing={3}>
            <Grid size={12}>
                <Stack>
                    <MainStatsCardContainer />
                </Stack>
            </Grid>
            <Grid size={12}>
                <Stack>
                    <SectorAllocationContainer />
                </Stack>
            </Grid>
            <Grid size={12}>
                <Stack>
                    <PerformanceAttributionContainer />
                </Stack>
            </Grid>
            <Grid size={12}>
                <Stack>
                    <MonthlyInvestedContainer />
                </Stack>
            </Grid>
            <Grid size={12}>
                <Stack>
                    <DailyReturnsContainer />
                </Stack>
            </Grid>
            <Grid size={12}>
                <Stack>
                    <DrawdownContainer />
                </Stack>
            </Grid>
            <Grid size={12}>
                <Stack>
                    <BetaContainer />
                </Stack>
            </Grid>
        </Grid>
    )
}