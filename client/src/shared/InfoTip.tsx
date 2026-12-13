import type { ReactNode } from "react";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

export interface InfoTipProps {
    term: string;
    definition: string;
    purpose: string;
    personal?: ReactNode;
}

export const Highlight = ({ children }: { children: ReactNode }) => (
    <Box component="span" sx={{ fontWeight: 700, color: "primary.main" }}>
        {children}
    </Box>
);

const SectionLabel = ({ children }: { children: ReactNode }) => (
    <Typography
        variant="caption"
        sx={{
            display: "block",
            mt: 1.5,
            mb: 0.25,
            fontWeight: 700,
            letterSpacing: 0.8,
            textTransform: "uppercase",
            color: "text.secondary",
        }}
    >
        {children}
    </Typography>
);

export default function InfoTip({ term, definition, purpose, personal }: InfoTipProps) {
    return (
        <Tooltip
            placement="bottom-end"
            enterTouchDelay={0}
            leaveTouchDelay={8000}
            title={
                <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "primary.main", lineHeight: 1.3 }}>
                        {term}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                        {definition}
                    </Typography>

                    <SectionLabel>Purpose</SectionLabel>
                    <Typography variant="body2">{purpose}</Typography>

                    {personal && (
                        <>
                            <SectionLabel>Your wallet</SectionLabel>
                            <Typography variant="body2">{personal}</Typography>
                        </>
                    )}
                </Box>
            }
            slotProps={{
                tooltip: {
                    sx: {
                        maxWidth: 360,
                        p: 2,
                        bgcolor: "background.paper",
                        color: "text.primary",
                        border: 1,
                        borderColor: "divider",
                        boxShadow: 3,
                    },
                },
            }}
        >
            <IconButton aria-label={`What is ${term}?`} sx={{ color: "text.secondary" }}>
                <InfoOutlinedIcon sx={{ fontSize: 26 }} />
            </IconButton>
        </Tooltip>
    );
}