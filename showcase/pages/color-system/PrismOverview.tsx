import { Button, Card } from "../../../Jacinth/src";

export function PrismOverview() {
    return (
        <section className="prism-overview">
            <h2>Behind the Prism</h2>

            <p>
                Prism is the CSS color engine behind Jacinth, designed
                to reduce the complexity of maintaining a consistent,
                accessible visual language across an application.
                Rather than defining colors individually, Prism derives
                them from a small set of foundational values.
            </p>

            <div className="prism-architecture">
                <div className="prism-architecture-step">
                    <i className="fa-light fa-palette" aria-hidden="true" />
                    <h3>Foundation</h3>
                    <p>
                        Eight configurable hue and saturation pairs
                        establish the foundational palette.
                    </p>
                </div>

                <div className="prism-architecture-step">
                    <i className="fa-light fa-tags" aria-hidden="true" />
                    <h3>Semantics</h3>
                    <p>
                        Seven semantic roles assign meaning to colors,
                        independently of their actual values.
                    </p>
                </div>

                <div className="prism-architecture-step">
                    <i className="fa-light fa-layer-group" aria-hidden="true" />
                    <h3>Dispersion</h3>
                    <p>
                        Seven calculated tonal levels produce 49
                        semantic color tokens from the foundational
                        palette.
                    </p>
                </div>

                <div className="prism-architecture-step">
                    <i className="fa-light fa-gem" aria-hidden="true" />
                    <h3>Prism</h3>
                    <p>
                        Relative luminance calculations generate
                        contrast-aware foregrounds and adaptive
                        interaction colors.
                    </p>
                </div>
            </div>

            <h2>Designed for Developers</h2>

            <p>
                Components consume a consistent set of CSS custom
                properties rather than implementing their own styling
                calculations. Semantic colors, appearances, edges,
                corners, sizes, and weights can be selected through
                declarative HTML attributes.
            </p>

            <p>
                Prism operates entirely in native CSS. React provides
                the component interfaces and interactive demonstrations,
                but is not required by the underlying styling engine.
            </p>

            <h2>Accessibility by Design</h2>

            <p>
                Prism evaluates relative luminance rather than relying
                on fixed HSL lightness differences. Foreground colors
                are constrained by a configurable contrast target,
                while hover and active colors account for maintaining
                contrast throughout interaction.
            </p>

            <p>
                Text appearances account for their surrounding surface
                and preserve the source color's hue and saturation
                wherever contrast permits.
            </p>
        </section>
    );
}

interface PrismCodeProps {
    onCloseClicked: () => void;
}

export function PrismCode({ onCloseClicked} : PrismCodeProps) {
    return (
        <Card
            header={
                <div className="prism-code-header">
                    <h2>Code Examples</h2>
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
            <div className="prism-code-examples">
                <section>
                    <h3>React Component</h3>

                    <p>
                        Consume Jacinth through its strongly typed
                        component interface.
                    </p>

                    <pre><code>{`<Button
        variant="royal-pale"
        corner="pill"
    >
        Example
    </Button>`}</code></pre>
                </section>

                <section>
                    <h3>Native HTML</h3>

                    <p>
                        Use the same styling system without a JavaScript
                        framework.
                    </p>

                    <pre><code>{`<button
        class="example-button"
        data-variant="royal-pale"
        data-corner="pill"
    >
        Example
    </button>`}</code></pre>
                </section>

                <section>
                    <h3>Direct Prism Consumption</h3>

                    <p>
                        Supply a custom color independently of the
                        semantic palette.
                    </p>

                    <pre><code>{`<button class="example-button" data-prism>
        Custom Color
    </button>

    <style>
        .example-button {
            --jc-style-base-color: rebeccapurple;
        }
    </style>`}</code></pre>
                </section>

                <section>
                    <h3>Shared Styling Contract</h3>

                    <p>
                        Both native examples consume the same calculated
                        styling properties.
                    </p>

                    <pre><code>{`.example-button {
        color: var(--jc-style-text-color);
        background-color: var(--jc-style-bg-color);

        border-color: var(--jc-style-border-color);
        border-width: var(--jc-style-border-width);
        border-style: var(--jc-style-border-style);
        border-radius: var(--jc-style-corner-radius);

        &:hover {
            background-color:
                var(--jc-style-bg-hover-color);
        }

        &:active {
            background-color:
                var(--jc-style-bg-active-color);
        }

        &:focus-visible {
            outline: 2px solid
                var(--jc-color-focus-outline);
            outline-offset: 2px;
        }
    }`}</code></pre>
                </section>
            </div>
        </Card>
    );
}