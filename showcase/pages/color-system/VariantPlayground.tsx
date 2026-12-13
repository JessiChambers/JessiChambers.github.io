import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
    Button,
    Card,
    type Appearance,
    type ColorTone,
    type Corner,
    type Edge,
    type SemanticColor,
    type Size,
    type Variant,
    type Weight
} from "../../../Jacinth/src";
import { defaultTheme, type Theme } from "./theme";

interface VariantPlaygroundProps {
    theme: Theme;
    builderOpen?: boolean;
    actions?: ReactNode;
}

type PreviewState = "default" | "hover" | "active";
type Surface = "white" | "application" | "gray" | "black" | "green" | "seagreen";

interface Settings {
    semantic: SemanticColor;
    tone: ColorTone | "";
    appearance: Appearance | "";
    surface: Surface;
    edge: Edge;
    corner: Corner;
    size: Size;
    weight: Weight;
    state: PreviewState;
}

const defaultSettings: Settings = {
    semantic: "royal",
    tone: "",
    appearance: "",
    surface: "white",
    edge: "solid",
    corner: "pill",
    size: "medium",
    weight: "normal",
    state: "default"
};

const semanticColors = Object.keys(defaultTheme.semantics) as SemanticColor[];
const tones = ["air", "pale", "lt", "", "dk", "deep", "ink"] as const;
const edges = ["none", "dotted", "dashed", "solid", "double", "groove", "ridge", "inset", "outset", "heavy"] as const;
const corners = ["sharp", "hard", "default", "comfy", "pillow", "none", "pill"] as const;
const sizes = ["xx-small", "x-small", "small", "medium", "large", "x-large", "xx-large", "xxx-large"] as const;
const weights = ["normal", "bold", "bolder"] as const;
const previewStates = ["default", "hover", "active"] as const;

const surfaces: Record<Surface, { label: string; color: string }> = {
    white: { label: "White", color: "white" },
    application: { label: "Application", color: "var(--jc-color-background)" },
    gray: { label: "Gray", color: "#808080" },
    black: { label: "Black", color: "black" },
    green: { label: "Green", color: "green" },
    seagreen: { label: "Sea Green", color: "seagreen" }
};

const toneLabels: Record<ColorTone | "", string> = {
    air: "Air", pale: "Pale", lt: "Light", "": "Default",
    dk: "Dark", deep: "Deep", ink: "Ink"
};

const backgroundProperties: Record<PreviewState, string> = {
    default: "--jc-style-bg-color",
    hover: "--jc-style-bg-hover-color",
    active: "--jc-style-bg-active-color"
};

interface LinearColor {
    channels: [number, number, number];
    alpha: number;
}

type Ratios = Record<PreviewState, number | null>;
const emptyRatios: Ratios = { default: null, hover: null, active: null };

/* Measurement only: the browser converts Prism's computed colors to linear
   sRGB. React never generates or corrects the preview colors. */
function readLinearColor(probe: HTMLElement, value: string): LinearColor | null {
    if (!value.trim()) return null;

    probe.style.color = "";
    probe.style.color = `color(from ${value} srgb-linear r g b / alpha)`;
    if (!probe.style.color) return null;

    const serialized = getComputedStyle(probe).color;
    const match = /^color\(srgb-linear\s+([^/]+?)(?:\s*\/\s*([^)]*))?\)$/.exec(serialized);
    if (!match) return null;

    const readNumber = (token: string) => token.endsWith("%")
        ? Number.parseFloat(token) / 100
        : Number(token);
    const channels = match[1].trim().split(/\s+/).map(readNumber);
    const alpha = match[2] ? readNumber(match[2].trim()) : 1;

    if (channels.length !== 3 || !channels.every(Number.isFinite) || !Number.isFinite(alpha)) {
        return null;
    }
    return { channels: channels as LinearColor["channels"], alpha };
}

function contrastRatio(foreground: LinearColor | null, background: LinearColor | null) {
    // Prism's contrast contract covers opaque foregrounds and surfaces.
    if (!foreground || !background || foreground.alpha !== 1 || background.alpha !== 1) {
        return null;
    }
    const luminance = ({ channels: [r, g, b] }: LinearColor) =>
        0.2126 * r + 0.7152 * g + 0.0722 * b;
    const a = luminance(foreground);
    const b = luminance(background);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function PlaygroundSelect<T extends string>({
    label, value, options, onChange, getLabel
}: {
    label: string;
    value: T;
    options: readonly T[];
    onChange: (value: T) => void;
    getLabel?: (value: T) => string;
}) {
    return (
        <label className="playground-field">
            <span>{label}</span>
            <select value={value} onChange={event => onChange(event.target.value as T)}>
                {options.map(option => (
                    <option key={option} value={option}>
                        {getLabel?.(option) ?? option}
                    </option>
                ))}
            </select>
        </label>
    );
}

export function VariantPlayground({ theme, builderOpen, actions }: VariantPlaygroundProps) {
    const [settings, setSettings] = useState(defaultSettings);
    const [ratios, setRatios] = useState<Ratios>(emptyRatios);
    const [copyStatus, setCopyStatus] = useState("");
    const previewRef = useRef<HTMLDivElement>(null);
    const probeRef = useRef<HTMLSpanElement>(null);

    function update<K extends keyof Settings>(key: K, value: Settings[K]) {
        setSettings(previous => ({ ...previous, [key]: value }));
        setCopyStatus("");
    }

    const variant: Variant = settings.tone
        ? `${settings.semantic}-${settings.tone}`
        : settings.semantic;
    const previewStyle = {
        "--jc-color-text-surface": surfaces[settings.surface].color
    } as CSSProperties;

    // Read the actual button's Prism outputs, including states not currently
    // displayed. Re-read when the theme, controls, or drawer visibility changes.
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const preview = previewRef.current;
            const button = preview?.querySelector("button.playground-example");
            const probe = probeRef.current;
            if (!preview || !button || !probe) return;

            const computed = getComputedStyle(button);
            const foregroundValue = computed.color;
            const backgroundValues = previewStates.map(state =>
                computed.getPropertyValue(backgroundProperties[state]).trim()
            );
            const surfaceValue = getComputedStyle(preview).backgroundColor;

            const foreground = readLinearColor(probe, foregroundValue);
            const surface = readLinearColor(probe, surfaceValue);
            const next: Ratios = { ...emptyRatios };

            previewStates.forEach((state, index) => {
                const background = readLinearColor(probe, backgroundValues[index]);
                // The resting Text appearance is transparent; its actual
                // backdrop is the preview's declared surface.
                next[state] = contrastRatio(
                    foreground,
                    background?.alpha === 0 ? surface : background
                );
            });
            setRatios(next);
        });
        return () => cancelAnimationFrame(frame);
    }, [settings, theme, builderOpen]);

    const snippet = [
        "<Button",
        `    variant="${variant}"`,
        ...(settings.appearance ? [`    appearance="${settings.appearance}"`] : []),
        `    corner="${settings.corner}"`,
        `    edge="${settings.edge}"`,
        `    size="${settings.size}"`,
        `    weight="${settings.weight}"`,
        ">",
        "    Example Button",
        "</Button>"
    ].join("\n");

    async function copySnippet() {
        try {
            await navigator.clipboard.writeText(snippet);
            setCopyStatus("Copied");
        } catch {
            setCopyStatus("Copy unavailable; select the code to copy manually.");
        }
    }

    return (
        <Card
            header = {
                <div className="playground-heading">
                    <h2>Styling Playground</h2>
                    {actions}
                </div>
            }>
            <section className="variant-playground" aria-label="Prism styling playground">
                <div className="playground-desc-header">
                    <p>Explore Jacinth's styling attributes and see Prism maintain text contrast across interaction states.</p>
                    <Button
                        variant="neutral-air"
                        appearance="text"
                        corner="pill"
                        size="small"
                        onClick={() => { setSettings(defaultSettings); setCopyStatus(""); }}
                    >
                        <i className="fa-solid fa-rotate-left" />
                        <div>Reset</div>
                    </Button>
                </div>

                <div className="playground-surface" ref={previewRef} style={previewStyle}>
                    <Button
                        className="playground-example"
                        data-preview-state={settings.state}
                        variant={variant}
                        appearance={settings.appearance || undefined}
                        corner={settings.corner}
                        edge={settings.edge}
                        size={settings.size}
                        weight={settings.weight}
                    >
                        Example Button
                    </Button>
                </div>
                <span ref={probeRef} className="playground-color-probe" aria-hidden="true" />

                <div className="playground-state-controls" role="group" aria-label="Preview state">
                    {previewStates.map(state => (
                        <Button key={state} variant="royal-air" size="small"
                            aria-pressed={settings.state === state}
                            onClick={() => update("state", state)}>
                            {state === "default" ? "Default / Live" : state}
                        </Button>
                    ))}
                </div>

                <div className="playground-contrast" aria-label="Computed text contrast">
                    {previewStates.map(state => {
                        const ratio = ratios[state];
                        return (
                            <div className="playground-contrast-result" key={state}>
                                <span>{state}</span>
                                <strong>{ratio === null ? "—" : `${ratio.toFixed(2)}:1`}</strong>
                                <small>{ratio === null ? "Unavailable" : ratio >= 4.5 ? "AA pass" : "Below AA"}</small>
                            </div>
                        );
                    })}
                </div>
                <p className="playground-note">Measured from the computed colors. AA normal-text threshold: 4.5:1.</p>

                <div className="playground-controls">
                    <PlaygroundSelect label="Semantic color" value={settings.semantic}
                        options={semanticColors} onChange={value => update("semantic", value)} />
                    <PlaygroundSelect label="Tone" value={settings.tone}
                        options={tones} getLabel={value => toneLabels[value]} onChange={value => update("tone", value)} />
                    <PlaygroundSelect label="Appearance" value={settings.appearance}
                        options={["", "text"] as const} getLabel={value => value || "Standard"}
                        onChange={value => update("appearance", value)} />
                    <PlaygroundSelect label="Surface" value={settings.surface}
                        options={Object.keys(surfaces) as Surface[]} getLabel={value => surfaces[value].label}
                        onChange={value => update("surface", value)} />
                    <PlaygroundSelect label="Corner" value={settings.corner}
                        options={corners} onChange={value => update("corner", value)} />
                    <PlaygroundSelect label="Edge" value={settings.edge}
                        options={edges} onChange={value => update("edge", value)} />
                    <PlaygroundSelect label="Size" value={settings.size}
                        options={sizes} onChange={value => update("size", value)} />
                    <PlaygroundSelect label="Weight" value={settings.weight}
                        options={weights} onChange={value => update("weight", value)} />
                </div>

                <div className="playground-heading">
                    <h3>Component Usage</h3>
                    <Button variant="royal-air" appearance="text" size="small" onClick={copySnippet}>
                        Copy
                    </Button>
                </div>
                <span role="status" className="playground-note" hidden={!copyStatus}>{copyStatus}</span>
                <pre className="playground-code"><code>{snippet}</code></pre>
                {settings.appearance === "text" && (
                    <p className="playground-note">For custom opaque surfaces, set --jc-color-text-surface to the actual background color.</p>
                )}
            </section>
        </Card>
    );
}
