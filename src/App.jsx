import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Highlights from "./pages/Highlights";
import Footer from "./components/Footer";
import "./App.css";


function App() {
  const appStyle = {
    margin: 0,
    padding: 0,
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f4f4",
    color: "#333",
    overflowX: "hidden", // ✅ stops horizontal scrolling
  };

  return (
    <div style={appStyle}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/highlights" element={<Highlights />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
