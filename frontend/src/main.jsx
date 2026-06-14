import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import CancerDetail from "./pages/CancerDetail.jsx";
import DrugDetail from "./pages/DrugDetail.jsx";
import About from "./pages/About.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cancer/:code" element={<CancerDetail />} />
            <Route path="/drug/:code" element={<DrugDetail />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  </React.StrictMode>
);
