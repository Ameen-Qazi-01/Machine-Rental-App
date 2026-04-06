import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from
"react-router-dom";

// Pages
import Home from "./pages/Home";
import AddMachine from "./pages/AddMachine";
import DeleteMachine from "./pages/DeleteMachine";
import UpdateMachine from "./pages/UpdateMachine";
import About from "./pages/About";

function App() {
  return (
    <Router>
      {/* Navbar (Top Navigation) */}
      <Navbar />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddMachine />} />
        <Route path="/delete" element={<DeleteMachine />} />
        <Route path="/update" element={<UpdateMachine />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;