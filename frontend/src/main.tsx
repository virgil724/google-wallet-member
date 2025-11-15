import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import "./App.css";
import Home from "./pages/Home.tsx";
import Login from "./pages/Login.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import CreateProgram from "./pages/CreateProgram.tsx";
import PublicProgram from "./pages/PublicProgram.tsx";
import ManageProgram from "./pages/ManageProgram.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <StrictMode>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-program" element={<CreateProgram />} />
        <Route path="/program/:programId" element={<PublicProgram />} />
        <Route
          path="/my-programs/:programId/manage"
          element={<ManageProgram />}
        />
      </Routes>
    </StrictMode>
  </BrowserRouter>
);
