"use client"
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import HireModal from "../sub/HireModal";

const Navbar = () => {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "skills", "projects", "blog", "contact"];
      const scrollPosition = window.scrollY;

      setScrolled(scrollPosition > 50);

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop - 100) {
          setActive(section);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`w-full h-[65px] fixed top-0 backdrop-blur-md z-50 px-10 transition-all duration-300 ${
          scrolled ? "bg-surface/80 ring-1 ring-white/10" : "bg-transparent"
        }`}
      >
        <div className="w-auto h-full flex flex-row items-center justify-between m-auto px-[10px]">
          <a href="#home" className="h-full w-auto flex flex-row items-center">
            <Image 
              src="/joanlogo.png"
              alt="Joan Logo"
              width={150}
              height={150}
              className="ml-[100px] cursor-pointer hover:animate-slowspin object-contain"
              priority
            />
          </a>

          <div className="w-[600px] h-full flex flex-row items-center justify-between md:mr-20">
            <div className="flex items-center justify-between w-full h-auto ring-1 ring-white/10 bg-surface/60 mr-[15px] px-[20px] py-[10px] rounded-full text-zinc-200">
              {["about", "skills", "projects", "blog", "contact"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item}`}
                  className={`cursor-pointer transition-colors duration-300 text-sm ${
                    active === item 
                      ? "text-accent font-semibold" 
                      : "text-zinc-200 hover:text-accent"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActive(item)}
                >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </motion.a>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="bg-accent text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 hover:bg-accent/90 hover:shadow-[0_0_20px_rgba(96,165,250,0.4)]"
          >
            Hire Me
          </motion.button>
        </div>
      </motion.nav>

      <HireModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </>

    
  );
};

export default Navbar;