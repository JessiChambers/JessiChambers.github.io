import { Link } from "../../Jacinth/src";

export function NotFound() {
    return (
        <main className="not-found-page">
            <i
                className="fa-light fa-gem"
                aria-hidden="true"
            />

            <h1>404</h1>
            <h2>A Hidden Gem?</h2>

            <p>
                Unfortunately, this page is a little too well hidden.
            </p>

            <p>
                The page you're looking for may have moved
                or doesn't exist.
            </p>

            <div className="not-found-actions">
                <Link 
                    href="#/"
                    variant="royal-air"
                    edge="solid"
                >
                    <i className="fa-light fa-house" aria-hidden="true" />
                    Return Home
                </Link>
                <Link 
                    href="#/demos"
                    variant="royal-air"
                    appearance="text"
                >
                    Explore Demos
                    <i className="fa-light fa-arrow-right" aria-hidden="true" />
                </Link>
            </div>
        </main>
    );
}