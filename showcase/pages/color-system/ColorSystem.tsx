import { DemoPage } from "../../components/DemoPage";
import type { SemanticColor, ColorTone } from "../../../Jacinth/src";
import { useId, useState } from "react";
import { Button, Card } from "../../../Jacinth/src";
import { defaultTheme, getThemeStyles } from "./theme";
import { ThemeBuilder } from "./ThemeBuilder";
import { VariantPlayground } from "./VariantPlayground";
import { PrismCode, PrismOverview } from "./PrismOverview";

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
    const [showCode, setShowCode] = useState(false);
    const codeId = useId();

    const builderId = useId();

    const description = `A framework-independent CSS color engine that transforms
                         foundational colors into dynamic semantic palettes,
                         contrast-aware foregrounds, and adaptive interaction 
                         states — without JavaScript-driven color calculations.`;

    return (
        <DemoPage
            title="Prism Color Engine"
            description={description}>
            <div
                className="prism-workspace"
                data-jc-theme
                style={getThemeStyles(theme)}>
                <div
                    className="prism-panel-group"
                    data-panel-open={showBuilder || undefined}>
                    <Card
                        header= {
                            <div className="prism-section-header">
                                <h2>Semantic Palette</h2>

                                <Button
                                    variant="royal"
                                    appearance="text"
                                    aria-label={showBuilder
                                        ? "Hide Theme Builder"
                                        : "Show Theme Builder"}
                                    aria-expanded={showBuilder}
                                    aria-controls={builderId}
                                    onClick={() => setShowBuilder(prev => !prev)}>
                                    <i
                                        className="fa-light fa-sliders"
                                        aria-hidden="true"/>
                                </Button>
                            </div>
                        }>
                        <section className="color-system">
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
                    </Card>

                    <aside
                        id={builderId}
                        className="prism-builder"
                        aria-label="Theme Builder"
                        hidden={!showBuilder}
                    >
                        <ThemeBuilder
                            theme={theme}
                            onChange={setTheme}
                            onCloseClicked={() => {setShowBuilder(false)}}
                        />
                    </aside>
                </div>
                <div
                    className="prism-panel-group"
                    data-panel-open={showCode || undefined}
                >
                    <VariantPlayground
                        theme={theme}
                        builderOpen={showBuilder}
                        actions={
                            <Button
                                variant="royal"
                                appearance="text"
                                aria-label={showCode
                                    ? "Hide Code"
                                    : "Show Code"}
                                aria-expanded={showCode}
                                aria-controls={codeId}
                                onClick={() => setShowCode(prev => !prev)}
                            >
                                <i
                                    className="fa-light fa-code"
                                    aria-hidden="true"
                                />
                            </Button>
                        }
                    />

                    <aside
                        id={codeId}
                        className="prism-code-panel"
                        aria-label="Implementation examples"
                        hidden={!showCode}
                    >
                        <PrismCode onCloseClicked={() => {setShowCode(false)}} />
                    </aside>
                </div>

                <PrismOverview />
            </div>
        </DemoPage>
    );
}