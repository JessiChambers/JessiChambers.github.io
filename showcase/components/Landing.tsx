import { Link } from "../../src";

export function Landing() {
    return (
        <div className="landing">
            <div className="landing-content">
                <div className="hero-group">
                    <h1 className="hero-name" aria-label="Jessica Chambers">
                        <span className="hero-word" aria-hidden="true">
                            <svg className="hero-initial"
                                viewBox="10 17 43 79">
                                <path
                                    d="M 14 48
                                    C 23 53, 44 37, 49 21
                                    C 46 37, 50 58, 42 76
                                    C 36 89, 29 95, 24 89
                                    C 17 82, 27 68, 38 60"
                                />
                            </svg>
                            <span>essica</span>
                        </span>
                        {" "}
                        <span className="hero-word" aria-hidden="true">
                            <svg className="hero-initial"
                                viewBox="43 47 40 48">
                                <path
                                    d="M 66 52
                                    C 56 49, 50 62, 49 74
                                    C 46 87, 56 92, 67 88
                                    C 72 86, 76 83, 79 81"
                                />
                            </svg>
                            <span>hambers</span>
                        </span>
                    </h1>
                    <div>
                        <div className="career-title">
                            UI/UX Engineer
                        </div>
                        <div className="landing-message">
                            I love building clean, intuitive interfaces that make complex experiences feel effortless.
                        </div>
                    </div>
                </div>
                <Link
                    href="#/demos"
                    variant="royal"
                    appearance="invert"
                    edge="solid"
                    corner="pill"
                >Demos</Link>
            </div>
        </div>
    );
}