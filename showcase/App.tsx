import { Header } from "./components/Header";
import "./App.css";
import { Landing } from "./components/Landing";
import { Footer } from "./components/Footer";

function App() {
    return (
        <jc-main>
            <Header />
            <Landing /> 
            <Footer />
        </jc-main>
    );
}

export default App;