import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Players from "./pages/Players";
import Saved from "./pages/Saved";
import Compare from "./pages/Compare";
import DraftChallenge from "./pages/DraftChallenge";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/players" element={<Players />} />
      <Route path="/saved" element={<Saved />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/draft" element={<DraftChallenge />} />
    </Routes>
  );
}

export default App;
