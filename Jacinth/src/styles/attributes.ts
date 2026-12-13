/**
 * JACINTH | Declarative Styling Types
 *
 * Shared TypeScript contracts for the styling attributes in attributes.css.
 * Keep supported values synchronized with their CSS implementations.
 *
 * Components may consume all or a subset of the shared styling properties.
 */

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
    | "pale"
    | "lt"
    | "dk"
    | "deep"
    | "ink";

export type Variant =
    | SemanticColor
    | `${SemanticColor}-${ColorTone}`;

export type Appearance =
    | "default"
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
    | "normal"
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

export interface AttributeProps {
    variant?: Variant;
    appearance?: Appearance;
    edge?: Edge;
    corner?: Corner;
    weight?: Weight;
    size?: Size;
}