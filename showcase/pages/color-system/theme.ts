import type { CSSProperties } from "react";
import type { SemanticColor } from "../../../Jacinth/src";

export type BaseColor =
    | "red"
    | "orange"
    | "yellow"
    | "green"
    | "cyan"
    | "blue"
    | "purple"
    | "gray";

export interface HSColor {
    hue: number;
    saturation: number;
}

export interface Theme {
    palette: Record<BaseColor, HSColor>;
    semantics: Record<SemanticColor, BaseColor>;
}

export const defaultTheme: Theme = {
    palette: {
        red:    { hue: 0,   saturation: 75 },
        orange: { hue: 40,  saturation: 80 },
        yellow: { hue: 55,  saturation: 65 },
        green:  { hue: 120, saturation: 37.5 },
        cyan:   { hue: 190, saturation: 70 },
        blue:   { hue: 235, saturation: 60 },
        purple: { hue: 270, saturation: 60 },
        gray:   { hue: 0,   saturation: 0 }
    },
    semantics: {
        primary: "blue",
        info: "cyan",
        success: "green",
        warning: "orange",
        danger: "red",
        royal: "purple",
        neutral: "gray"
    }
};

export function getThemeStyles(theme: Theme) {
    const styles: CSSProperties &
        Record<`--jc-color-${string}-hs`, string> = {};

    Object.entries(theme.palette).forEach(([name, color]) => {
        styles[`--jc-color-${name}-hs`] =
            `${color.hue}, ${color.saturation}%`;
    });

    Object.entries(theme.semantics).forEach(([semantic, source]) => {
        styles[`--jc-color-${semantic}-hs`] =
            `var(--jc-color-${source}-hs)`;
    });

    return styles;
}