import { Grid, Stack } from "@mui/material";
import MainStatsCardContainer from "./mainStatsCard/MainStatsCardContainer";
import SectorAllocationContainer from "./sectorAllocation/SectorAllocationContainer";
import PerformanceAttributionContainer from "./performanceAttribution/PerformanceAttributionContainer";
import MonthlyInvestedContainer from "./monthlyInvested/MonthlyInvestedContainer";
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
        </Grid>
    )
}