import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import About from "./components/About";
import Qualification from "./components/Qualification";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Sidebar />
      <main className="main">
        <Home />
        <About />
        <Qualification />
        <Skills />
        <Work />
        <Contact />
      </main>
    </>
  );
}

export default App;
