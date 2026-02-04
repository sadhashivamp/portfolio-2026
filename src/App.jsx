import Contact from "./components/Contact";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Specialties from "./components/Specialties";
import WorkProcess from "./components/WorkProcess";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Specialties />
      <Skills />
      <Education />
      <WorkProcess />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
