import type { ComponentPropsWithoutRef } from "react";
import type { VariantProps } from "../styles/variants";

export interface LinkProps
    extends ComponentPropsWithoutRef<"a">, VariantProps {
    href: string;
}

export function Link({
    variant = "primary",
    appearance,
    corner,
    edge,
    size,
    weight,
    className,
    children,
    ...props
}: LinkProps) {
    return (
        <a
            {...props}
            className={["jc-button", className].filter(Boolean).join(" ")}
            data-variant={variant}
            data-appearance={appearance}
            data-corner={corner}
            data-edge={edge}
            data-size={size}
            data-weight={weight}
        >
            {children}
        </a>
    );
}