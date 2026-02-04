import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./modules/About/About";
import Home from "./modules/Home/Home";
import Sidebar from "./shared/Sidebar/Sidebar";

function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/contact" element={<Contact />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
