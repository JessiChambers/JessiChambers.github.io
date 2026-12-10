import { Button } from "../../src";

export function Footer() {
    return (
        <footer className="showcase-footer">
            <Button appearance="text" variant="neutral-ink"><i className="fa-brands fa-square-github" data-size="x-large"/></Button>
            <Button appearance="text"><i className="fa-brands fa-linkedin" data-size="x-large"/></Button>
        </footer>
    );
}