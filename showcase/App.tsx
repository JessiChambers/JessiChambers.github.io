import { Header } from "./components/Header";
import "./App.css";
import { Landing } from "./components/Landing";
import { Footer } from "./components/Footer";
import { Navigate, Route, Routes } from "react-router";
import { Demos } from "./components/Demos";
import { DemoPage } from "./components/DemoPage";
import { ColorSystem } from "./pages/color-system/ColorSystem";
import { Button } from "../src";
import { Sandbox } from "./components/Sandbox";

function App() {
    return (
        <jc-main>
            <Header />
            <div className="router-content">
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/demos" element={<Demos />}>
                        <Route index element={<Navigate to="color-system" replace />} />
                        <Route path="color-system" element={<ColorSystem />} />
                        <Route path="responsive-data" element={<h1>Responsive Data</h1>} />
                    </Route>
                    <Route path="/about" element={<h1>About</h1>} />
                    <Route path="/sandbox" element={<Sandbox />} />
                    <Route path="*" element={<h1>Page Not Found</h1>} />
                </Routes>
            </div>
            <Footer />
        </jc-main>
    );
}

export default App;