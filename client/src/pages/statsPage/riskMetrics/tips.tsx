import { Highlight, type InfoTipProps } from "../../../shared/InfoTip";



const pct = (v: number, digits = 1) => `${(Math.abs(v) * 100).toFixed(digits)}%`;

export const betaTip = (beta?: number): InfoTipProps => ({
    term: "Beta",
    definition: "How strongly your portfolio follows the market.",
    purpose: "Shows whether you ride TASI's ups and downs more, or less, than the index itself.",
    personal:
        beta === undefined ? (
            "Not enough data yet to measure yours."
        ) : (
            <>
                When TASI moves 10%, your wallet moves about <Highlight>{(beta * 10).toFixed(1)}%</Highlight>.{" "}
                {beta < 0.95
                    ? "Calmer than the market."
                    : beta > 1.05
                    ? "Wilder than the market."
                    : "About the same as the market."}
            </>
        ),
});

export const drawdownTip = (max?: number, current?: number): InfoTipProps => ({
    term: "Max Drawdown",
    definition: "The biggest fall from a previous high.",
    purpose: "Shows how deep your worst dip has been, and how far you've climbed back since.",
    personal:
        max === undefined || current === undefined ? (
            "Not enough data yet."
        ) : (
            <>
                At your worst, your wallet sat <Highlight>{pct(max)}</Highlight> below its high.{" "}
                {current === 0 ? (
                    "Right now it's at a new high."
                ) : (
                    <>
                        Right now it's <Highlight>{pct(current)}</Highlight> below.
                    </>
                )}
            </>
        ),
});

export const dailyReturnsTip = (daily?: number): InfoTipProps => ({
    term: "Daily Returns",
    definition: "How much your portfolio and TASI each moved, every trading day.",
    purpose: "Shows how bumpy the ride is. Bigger bars mean a rougher day.",
    personal:
        daily === undefined ? (
            "Not enough data yet."
        ) : (
            <>
                On a normal day, your wallet moves about <Highlight>±{pct(daily, 2)}</Highlight>.
            </>
        ),
});