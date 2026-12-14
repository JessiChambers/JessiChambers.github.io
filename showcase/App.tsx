import { Header } from "./components/Header";
import "./App.css";
import { Landing } from "./components/Landing";
import { Footer } from "./components/Footer";
import { Navigate, Route, Routes } from "react-router";
import { Demos } from "./components/Demos";
import { ColorSystem } from "./pages/color-system/ColorSystem";
import { Sandbox } from "./components/Sandbox";
import { ResponsiveData } from "./pages/responsive-data/ResponsiveData";
import { About } from "./components/About";
import { NotFound } from "./components/NotFound";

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
                        <Route path="responsive-data" element={<ResponsiveData/>} />
                    </Route>
                    <Route path="/about" element={<About />} />
                    <Route path="/sandbox" element={<Sandbox />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </div>
            <Footer />
        </jc-main>
    );
}

export default App;