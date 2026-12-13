import { useState } from "react";
import { Button, Card } from "../../../Jacinth/src";
import type { SemanticColor } from "../../../Jacinth/src";
import { defaultTheme, type Theme, type BaseColor } from "./theme";

interface ThemeBuilderProps {
    theme: Theme;
    onChange: (theme: Theme) => void;
    onCloseClicked: () => void;
}

const baseColors = Object.keys(defaultTheme.palette) as BaseColor[];
const semanticColors = Object.keys(defaultTheme.semantics) as SemanticColor[];

export function ThemeBuilder({
    theme,
    onChange,
    onCloseClicked
}: ThemeBuilderProps) {
    const [selectedColor, setSelectedColor] = useState<BaseColor>("blue");

    const selected = theme.palette[selectedColor];

    const consumers = semanticColors.filter(
        semantic => theme.semantics[semantic] === selectedColor
    );

    function updateColor(property: "hue" | "saturation", value: number) {
        onChange({
            ...theme,
            palette: {
                ...theme.palette,
                [selectedColor]: {
                    ...selected,
                    [property]: value
                }
            }
        });
    }

    function updateSemantic(semantic: SemanticColor, source: BaseColor) {
        onChange({
            ...theme,
            semantics: {
                ...theme.semantics,
                [semantic]: source
            }
        });
    }

    return (
        <Card
            header = {
                <div className="theme-builder-heading">
                    <h2>Theme Builder</h2>
                    <Button 
                        size="small" 
                        variant="neutral-air" 
                        appearance="text"
                        corner="pill"
                        onClick={onCloseClicked}>
                        <i className="fa-solid fa-xmark" />
                    </Button>
                </div>
            }>
            <div className="theme-builder">

                <section>
                    <div className="foundational-palette-header">
                        <h3>Foundational Palette</h3>
                        <Button
                            variant="neutral-air"
                            appearance="text"
                            corner="pill"
                            size="small"
                            onClick={() => onChange(defaultTheme)}
                        >
                            <i className="fa-solid fa-rotate-left" />
                            <div>Reset</div>
                        </Button>
                    </div>

                    <div className="theme-base-colors">
                        {baseColors.map(color => (
                            <button
                                key={color}
                                type="button"
                                className="theme-base-color"
                                aria-pressed={selectedColor === color}
                                onClick={() => setSelectedColor(color)}
                            >
                                <span
                                    className="theme-color-swatch"
                                    style={{
                                        backgroundColor:
                                            `hsl(var(--jc-color-${color}-hs), var(--jc-color-base-l))`
                                    }}
                                />

                                <span>{color}</span>
                            </button>
                        ))}
                    </div>

                    <div className="theme-color-editor">
                        <div className="color-editor-header">
                            <span
                                className="theme-color-swatch"
                                style={{backgroundColor: `hsl(var(--jc-color-${selectedColor}-hs), var(--jc-color-base-l))`}}
                            />
                        </div>

                        <label>
                            <span>Hue: {selected.hue}°</span>

                            <input
                                type="range"
                                min={0}
                                max={359}
                                value={selected.hue}
                                onChange={event => updateColor(
                                    "hue",
                                    Number(event.target.value)
                                )}
                            />
                        </label>

                        <label>
                            <span>Saturation: {selected.saturation}%</span>

                            <input
                                type="range"
                                min={0}
                                max={100}
                                step={0.5}
                                value={selected.saturation}
                                onChange={event => updateColor(
                                    "saturation",
                                    Number(event.target.value)
                                )}
                            />
                        </label>

                        <div className="theme-color-consumers">
                            Used by: {consumers.join(", ") || "Unassigned"}
                        </div>
                    </div>
                </section>

                <section>
                    <h3>Semantic Assignments</h3>

                    <div className="theme-assignments">
                        {semanticColors.map(semantic => (
                            <div className="theme-semantic-assignment" key={semantic}>
                                <label>
                                    <span
                                        className="theme-assignment-swatch"
                                        style={{backgroundColor: `var(--jc-color-${semantic})`}}
                                    />
                                    <span>{semantic}</span>
                                </label>
                                <select
                                    value={theme.semantics[semantic]}
                                    onChange={event => updateSemantic(
                                        semantic,
                                        event.target.value as BaseColor
                                    )}
                                >
                                    {baseColors.map(color => (
                                        <option key={color} value={color}>
                                            {color}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </Card>
    );
}