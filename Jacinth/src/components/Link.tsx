import type { ComponentPropsWithoutRef } from "react";
import type { AttributeProps } from "../styles/attributes";

export interface LinkProps
    extends ComponentPropsWithoutRef<"a">, AttributeProps {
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