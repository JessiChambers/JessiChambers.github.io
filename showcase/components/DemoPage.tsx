import type { ReactNode } from "react";

export interface DemoPageProps {
    title: string;
    description?: string;
    children: ReactNode;
}

export function DemoPage({
    title,
    description,
    children,
}: DemoPageProps) {
    return (
        <section className="demo-page">
            <div className="demo-page-header">
                <h1 data-variant="royal">{title}</h1>
            </div>

            <div className="demo-page-content">
                {description && (
                    <p className="demo-description">
                        {description}
                    </p>
                )}

                <div className="demo-page-body">
                    {children}
                </div>
            </div>
        </section>
    );
}