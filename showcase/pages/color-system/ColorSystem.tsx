import { DemoPage } from "../../components/DemoPage";
import type { SemanticColor, ColorTone } from "../../../Jacinth/src";

const semanticColors: SemanticColor[] = [
    "primary",
    "info",
    "success",
    "warning",
    "danger",
    "royal",
    "neutral"
];

const tones: { label: string; value: ColorTone | "" }[] = [
    { label: "Air", value: "air" },
    { label: "Light", value: "lt" },
    { label: "Default", value: "" },
    { label: "Dark", value: "dk" },
    { label: "Ink", value: "ink" }
];

export function ColorSystem() {
    return (
        <DemoPage
            title="Semantic Color System"
            description="A calculation-driven, framework-independent color and styling system."
        >
            <section className="color-system">
                <h2>Semantic Palette</h2>
                <div className="semantic-palette">
                    <div className="semantic-palette-header-row">
                        <span className="semantic-palette-label-placeholder" />
                        <div className="semantic-palette-tone-headers">
                            {tones.map(({ label, value }) => {
                                return (
                                    <span key={value}>{label}</span>
                                )
                            })}
                        </div>
                    </div>
                    {semanticColors.map(color => (
                        <div className="semantic-palette-row" key={color}>
                            <span 
                                className="semantic-palette-label"
                                data-variant={color}
                                style={{
                                    color: `var(--jc-style-text-color)`
                                }}
                            >
                                {color}
                            </span>

                            <div className="semantic-palette-tones">
                                {tones.map(({ label, value }) => {
                                    const token = `${color}${value ? `-${value}` : ""}`;

                                    return (
                                        <div className="semantic-swatch" key={label}>
                                            <div
                                                className="semantic-swatch-color"
                                                style={{
                                                    backgroundColor: `var(--jc-style-bg-color)`
                                                }}
                                                title={token}
                                                data-variant={token}
                                            />

                                            {/* <span>{label}</span> */}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </DemoPage>
    );
}