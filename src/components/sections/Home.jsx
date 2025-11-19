import React from 'react';
import {RevealOnScroll} from "../RevealOnScroll";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >

      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent leading-tight">
            {"Hi, I'm Alia.<3"}
          </h1>

          <p className="text-gray-300 text-lg mb-8 max-w-lg mx-auto">
            I'm a full-stack developer who loves crafting clean, scalable web applications. My goal is to build solutions that offer both exceptional performance and a delightful user experience.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-6 rounded font-medium duration-500 relative overflow-hidden hover:bg-transparent hover:text-blue-400 hover:backdrop-blur-md hover:border hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/30 hover:scale-110 transition hover:duration-300 z-50"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="bg-blue-500/10 text-white py-3 px-6 rounded font-medium duration-500 relative overflow-hidden border-[0.13rem] border-blue-500/20 hover:bg-transparent hover:text-blue-400 hover:backdrop-blur-md hover:border hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/30 hover:scale-110 transition hover:duration-300 z-50"
            >
              Contact me
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

export default Home;
