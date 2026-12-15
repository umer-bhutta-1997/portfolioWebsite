import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Blogs from "./components/BlogList";
import BlogPost from "./components/BlogPost";
import AutocoderDetails from "./components/AutocoderDetails";
import CaseStudyList from "./components/CaseStudyList";
import CaseStudyPost from "./components/CaseStudyPost";
import CaseStudiesPreview from "./components/CaseStudiesPreview";
import NotFound from "./components/NotFound";
import RouteEffects from "./components/RouteEffects";

// The router is supplied by main.jsx in the browser and entry-server.jsx at build time.
function App() {
  return (
    <div className="relative">
      <RouteEffects />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Skills />
              <Experience />
              <Services />
              <Projects />
              <CaseStudiesPreview />
              <Contact />
              <Footer />
            </>
          }
        />
        <Route path="/projects/autocoder" element={<AutocoderDetails />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<BlogPost />} />
        <Route path="/case-studies" element={<CaseStudyList />} />
        <Route path="/case-studies/:slug" element={<CaseStudyPost />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
