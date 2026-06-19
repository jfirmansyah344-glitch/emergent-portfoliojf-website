import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Gallery from "@/banners/Gallery";
import "@/App.css";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Gallery />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
