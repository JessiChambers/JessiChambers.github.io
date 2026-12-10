import { Header } from "./components/Header";
import "./App.css";
import { Landing } from "./components/Landing";
import { Footer } from "./components/Footer";
import { Route, Routes } from "react-router";

function App() {
    return (
        <jc-main>
            <Header />
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/demos" element={<h1>Demos</h1>} />
                <Route path="/about" element={<h1>About</h1>} />
                <Route path="*" element={<h1>Page Not Found</h1>} />
            </Routes>            
            <Footer />
        </jc-main>
    );
}

export default App;