import { Button, Link } from "../../src";

export function Header() {
    return (
        <header className="showcase-header">
            <Link
                className="showcase-logo header-button"
                variant="royal-air"
                href="#/"
                aria-label="Jessica Chambers — Home"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none">
                    <path
                        d="M 14 48 C 23 53, 44 37, 49 21 C 46 37, 50 58, 42 76 C 36 89, 29 95, 24 89 C 17 82, 27 68, 38 60 C 47 54, 59 49, 66 52 C 56 49, 50 62, 49 74 C 46 87, 56 92, 67 88 C 78 84, 86.703194 80.428203, 90.703194 73.5 A 47 47 0 1 0 16.765981 83.234019"
                        stroke="currentColor"
                        stroke-width="4.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </Link>

            <nav aria-label="Main navigation">
                <Link
                    href="#/demos"
                    className="header-button"
                    variant="royal-air"
                >Demos</Link>
                <Link
                    href="#/about"
                    className="header-button"
                    variant="royal-air"
                >About</Link>
            </nav>
        </header>
    );
}