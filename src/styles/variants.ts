export type SemanticColor =
    | "primary"
    | "info"
    | "success"
    | "warning"
    | "danger"
    | "royal"
    | "neutral";

export type ColorTone =
    | "air"
    | "lt"
    | "dk"
    | "ink";

export type Variant =
    | SemanticColor
    | `${SemanticColor}-${ColorTone}`;

export type Appearance =
    | "invert"
    | "text";

export type Edge =
    | "none"
    | "dotted"
    | "dashed"
    | "solid"
    | "double"
    | "groove"
    | "ridge"
    | "inset"
    | "outset"
    | "heavy";

export type Corner =
    | "sharp"
    | "hard"
    | "default"
    | "comfy"
    | "pillow"
    | "none"
    | "pill";

export type Weight =
    | "bold"
    | "bolder";

export type Size =
    | "xx-small"
    | "x-small"
    | "small"
    | "medium"
    | "large"
    | "x-large"
    | "xx-large"
    | "xxx-large";

export interface VariantProps {
    variant?: Variant;
    appearance?: Appearance;
    edge?: Edge;
    corner?: Corner;
    weight?: Weight;
    size?: Size;
}