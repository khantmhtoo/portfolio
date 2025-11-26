import MainPage from "../src/pages/MainPage/MainPage.jsx";
import Navbar from "./components/navbar/Navbar.jsx";
import ThemeToggle from "./components/themetoggle/ThemeToggle.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <ThemeToggle />
      <MainPage />
    </ThemeProvider>
  );
}

export default App;
