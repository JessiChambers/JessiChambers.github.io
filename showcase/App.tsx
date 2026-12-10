import { Button } from "../src";
import "./App.css";

function App() {
    return (
        <jc-main>
            <h1>UI Engineering Portfolio</h1>

            <Button>Default</Button>
            <Button variant="success">Success</Button>
            <Button variant="danger-air">Danger Air</Button>
            <Button appearance="invert">Invert</Button>
            <Button appearance="text">Text</Button>
            <Button corner="pill">Pill</Button>
            <Button edge="dashed">Dashed</Button>
            <Button size="x-large">Large</Button>
            <Button disabled>Disabled</Button>
        </jc-main>
    );
}

export default App;