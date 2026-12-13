import { DemoPage } from "../../components/DemoPage";
import type { SemanticColor, ColorTone } from "../../../Jacinth/src";
import { useId, useState } from "react";
import { Button } from "../../../Jacinth/src";
import { defaultTheme, getThemeStyles } from "./theme";
import { ThemeBuilder } from "./ThemeBuilder";
import { VariantPlayground } from "./VariantPlayground";

const semanticColors:  { colorLabel: string; color: SemanticColor | "" }[] = [
    { colorLabel: "Primary", color: "primary" },
    { colorLabel: "Info", color: "info" },
    { colorLabel: "Success", color: "success" },
    { colorLabel: "Warning", color: "warning" },
    { colorLabel: "Danger", color: "danger" },
    { colorLabel: "Royal", color: "royal" },
    { colorLabel: "Neutral", color: "neutral" }
];

const tones: { toneLabel: string; tone: ColorTone | "" }[] = [
    { toneLabel: "Air", tone: "air" },
    { toneLabel: "Pale", tone: "pale" },
    { toneLabel: "Light", tone: "lt" },
    { toneLabel: "Default", tone: "" },
    { toneLabel: "Dark", tone: "dk" },
    { toneLabel: "Deep", tone: "deep" },
    { toneLabel: "Ink", tone: "ink" }
];

export function ColorSystem() {
    const [showBuilder, setShowBuilder] = useState(false);
    const [theme, setTheme] = useState(defaultTheme);

    const builderId = useId();

    return (
        <DemoPage
            title="Prism Color Engine"
            description="A calculation-driven, framework-independent color and styling system."
            actions={
                <Button
                    variant="royal-air"
                    aria-expanded={showBuilder}
                    aria-controls={builderId}
                    onClick={() => setShowBuilder(prev => !prev)}
                >
                    {showBuilder ? "Close Builder" : "Theme Builder"}
                </Button>
            }
        >
            <div
                className="prism-workspace"
                data-jc-theme
                style={getThemeStyles(theme)}
            >
                <div
                    className="prism-layout"
                    data-builder-open={showBuilder || undefined}
                >
                    <div className="prism-preview">
                        <section className="color-system">
                            <h2>Semantic Palette</h2>
                            <div className="semantic-palette">
                                <div className="semantic-palette-tone-headers">
                                    {tones.map(({ toneLabel, tone }) => {
                                        return (
                                            <span key={tone}>{toneLabel}</span>
                                        )
                                    })}
                                </div>
                            {semanticColors.map(({ colorLabel, color }) => (
                                <div className="semantic-palette-tones" key={color}>
                                    {tones.map(({ toneLabel, tone }) => {
                                        const token = `${color}${tone ? `-${tone}` : ""}`;

                                        return (
                                            <div className="semantic-swatch" key={toneLabel}>
                                                <div
                                                    className="semantic-swatch-color"
                                                    title={token}
                                                    data-variant={token}
                                                    data-weight="bold"
                                                >
                                                    { !tone && 
                                                        <div>{colorLabel}</div>
                                                    }
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                            </div>
                        </section>

                        <VariantPlayground
                            theme={theme}
                            builderOpen={showBuilder}
                        />
                    </div>

                    <aside
                        id={builderId}
                        className="prism-builder"
                        aria-label="Theme Builder"
                        hidden={!showBuilder}
                    >
                        <ThemeBuilder
                            theme={theme}
                            onChange={setTheme}
                        />
                    </aside>
                </div>
            </div>
        </DemoPage>
    );
}