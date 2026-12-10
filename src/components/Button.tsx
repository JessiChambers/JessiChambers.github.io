import type { ComponentPropsWithoutRef } from "react";
import type { VariantProps } from "../styles/variants";
import "../styles/Button.css";

export interface ButtonProps
    extends ComponentPropsWithoutRef<"button">, VariantProps {}

export function Button({
    variant = "primary",
    appearance,
    corner,
    edge,
    size,
    weight,
    disabled,
    className,
    type = "button",
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            type={type}
            className={["jc-button", className].filter(Boolean).join(" ")}
            disabled={disabled}
            data-disabled={disabled || undefined}
            data-variant={variant}
            data-appearance={appearance}
            data-corner={corner}
            data-edge={edge}
            data-size={size}
            data-weight={weight}
        >
            {children}
        </button>
    );
}