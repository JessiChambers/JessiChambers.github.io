import type { ReactNode } from "react";
import type { AttributeProps } from "../styles/attributes";

export interface CardProps extends AttributeProps { 
    header?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
}

export function Card({
    header,
    footer,
    children,
    variant = "neutral",
    appearance,
    corner,
    edge,
    size,
    weight,
    ...props
}: CardProps) {
    return (
        <div className="jc-card" data-variant={variant} {...props}>
            { !!header && 
                <div className="jc-card-header">
                    { header }
                </div>
            }
                <div className="jc-card-body">
                    { children }
                </div>
            { !!footer && 
                <div className="jc-card-footer">
                    { footer }
                </div>
            }
        </div>        
    );
}