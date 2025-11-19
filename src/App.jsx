import { useEffect, useState } from "react";
import "./App.css";
import LoadingScreen from "./components/LoadingScreen";
import "./index.css"
import Navbar from "./components/Navbar";
import MobileMenu from "./components/MobileMenu";
import Home from "./components/sections/Home";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import {RevealOnScroll} from "./components/RevealOnScroll";
import Contact from "./components/sections/Contact";
import Spline from '@splinetool/react-spline';
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({once: true});
  }, []);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)}/>} 
      
      {isLoaded && (
        <div className={`min-h-screen transition-opacity duration-700 opacity-100 bg-black z-1 text-gray-100 relative`}>

        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>

        <Home />
        <About />
        <Projects />
        <Contact />

        <div className="fixed -bottom-60 -right-210 h-full w-full pointer-events-none z-1">
          <Spline style={{ width: "80%", height: "80%" }}  data-aos="fade-zoom-in" data-aos-easing="ease-in-back" data-aos-offset="0" data-aos-delay="300" data-aos-duration="4500" scene="https://prod.spline.design/23egi473-szZ7IzI/scene.splinecode"/>
        </div>
      </div>
      )}
    </>
  )
}

export default App