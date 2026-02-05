import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Builder from "@/pages/Builder";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Builder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
