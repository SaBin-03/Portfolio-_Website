import React from "react";
import Navbar from "./constants/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import CustomCursor from "./constants/cursor";
import ProjectsDetail from "./components/ProjectsDetail";
import { Route, Routes } from "react-router-dom";

const App = () => {
  return (
    <div className="h-screen w-full relative">
      {/* CustomCursor */}
      <CustomCursor />

      {/* NavbAR Section */}
      <Navbar />

      <Routes >
        {/* ONE-PAGE PORTFOLIO */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <About />
              <Projects />
              <Skills />
              <Contact />
            </>
          }
        />

        {/* NEW PROJECTS DETAIL PAGE */}
        <Route path="/projectsdetail" element={<ProjectsDetail />} />
      </Routes>
    </div>
  );
};

export default App;
