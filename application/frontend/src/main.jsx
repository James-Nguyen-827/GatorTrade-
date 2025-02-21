import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import JoshuaProfile from "./pages/about/Joshua.jsx";
import TemuujinProfile from "./pages/about/Temuujin.jsx";
import Navbar from "./components/navbar.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Navbar/>


    <div className="container">
      <Routes>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="about/joshua-garcia" element={<JoshuaProfile />} />
        <Route path="about/temuujin-otgonbayar" element={<TemuujinProfile />} />
      </Routes>  
    </div>
    
  </BrowserRouter>
);