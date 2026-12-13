import { useId, useState, type ReactNode } from "react";
import { Button } from "../../Jacinth/src";

export interface DemoPageProps {
    title: string;
    description?: string;
    children: ReactNode;
    code?: ReactNode;
    actions?: ReactNode;
}

export function DemoPage({
    title,
    description,
    children,
    code,
    actions
}: DemoPageProps) {
    const [showCode, setShowCode] = useState(false);
    const codeId = useId();
    const hasCode = code != null;

    return (
        <section className="demo-page">
            <div className="demo-page-header">
                <h1 data-variant="royal">{title}</h1>

                <div className="demo-page-actions">
                    {actions}

                    {hasCode && (
                        <Button
                            variant="royal-air"
                            aria-expanded={showCode}
                            aria-controls={codeId}
                            onClick={() => setShowCode(prev => !prev)}
                        >
                            {showCode ? "Hide Code" : "Show Code"}
                        </Button>
                    )}
                </div>
            </div>

            {description && (
                <p className="demo-description">
                    {description}
                </p>
            )}

            <div className="demo-page-body">
                <div className="demo-preview">
                    {children}
                </div>

                {hasCode && (
                    <aside
                        id={codeId}
                        className="demo-code"
                        aria-label="Implementation examples"
                        hidden={!showCode}
                    >
                        {code}
                    </aside>
                )}
            </div>
        </section>
    );
}