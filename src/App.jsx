import React, { useRef } from "react";
import Navbar from "./components/Navbar.jsx";
import flower from "./assets/flower.png";
import LocomotiveScroll from "locomotive-scroll";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CenterText from "./CenterText.jsx";
import Paragraphdiv from "./components/Paragraphdiv.jsx";
import Botttomdiv from "./Botttomdiv.jsx";
import Footer from "./components/Footer.jsx";


const App = () => {

  const locomotiveScroll = new LocomotiveScroll();

  const imageRef = useRef(null);
  const main = useRef(null);

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "mainRef.current",
        markers: false,
        start: "top 0",
        end: "top -200%",
        scrub: 1
      }
    })

    tl.to(imageRef.current, {
      transform: 'translateY(-20%)',
      duration: 1,
    })

    tl.to(imageRef.current, {
      transform: 'translateY(-20%) scale(0.65)',
      duration: 1,
    })

  })
  return (
    <div ref={main} className="bg-red-950  min-h-screen  pt-[14vw] w-full text-white overflow-x-hidden">
      <Navbar />
      <div id="center" className="relative pb-[10vw] px-[8vw] font-[vogue]">
        <CenterText />
        <Paragraphdiv />
        <Botttomdiv />
        <img ref={imageRef} className=" h-[75vw] fixed right-[45%] top-[0%] " src={flower} alt="flower" />
      </div>
      <Footer/>
    </div>
  );
};

export default App;
