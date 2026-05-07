import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import {
  S1Hero, S2Contact, S3Skills, S4Education, S5Samsung,
  S6Lemonade, S7DDreamer, S8WorkExp, S9ExtraCur
} from './components/slides';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);
  const totalSlides = 9;

  useGSAP(() => {
    // Setup ScrollTrigger for active slide tracking
    const slides = gsap.utils.toArray('.slide-section') as HTMLElement[];
    
    slides.forEach((slide, i) => {
      ScrollTrigger.create({
        trigger: slide,
        start: 'top center',
        end: 'bottom center',
        onToggle: self => {
          if (self.isActive) setActiveSlide(i + 1);
        }
      });
      
      // Basic Animations within slides
      const fadeUps = slide.querySelectorAll('.gsap-fade-up');
      if(fadeUps.length) {
        gsap.fromTo(fadeUps, 
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power2.out', scrollTrigger: { trigger: slide, start: 'top 80%' } }
        );
      }
      
      const staggers = slide.querySelectorAll('.gsap-bento-stagger > div');
      if(staggers.length) {
        gsap.fromTo(staggers,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: slide, start: 'top 80%' } }
        );
      }
      
      const slideText = slide.querySelectorAll('.gsap-slide-text');
      if(slideText.length) {
        gsap.fromTo(slideText,
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: slide, start: 'top 75%' } }
        );
      }
      
      const slideImg = slide.querySelectorAll('.gsap-slide-image');
      if(slideImg.length) {
        gsap.fromTo(slideImg,
          { x: 50, opacity: 0, scale: 0.95 },
          { x: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: slide, start: 'top 75%' } }
        );
      }
      
      // Specifically for Magazine layered (S6)
      const magH = slide.querySelectorAll('.gsap-magazine-images > div');
      if(magH.length) {
        gsap.fromTo(magH,
           { y: 100, rotation: 0, opacity: 0 },
           { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'back.out(1.2)', scrollTrigger: { trigger: slide, start: 'top 75%' }}
        );
      }
    });

  }, { scope: containerRef });

  const scrollToSlide = (index: number) => {
    const el = document.getElementById(`slide-${index}`);
    if(el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="relative w-full overflow-x-hidden bg-[#F5F5F7]">
      
      {/* Header Glassmorphism */}
      <header className="absolute top-0 w-full z-50 flex items-center justify-between px-10 py-6 bg-white/65 backdrop-blur-[16px] border-b border-black/5">
         <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-[#FF61A6] rounded-lg flex items-center justify-center text-white font-bold heading-font">T</div>
           <span className="font-bold tracking-tight text-lg heading-font">HPTHAO.</span>
         </div>
         <nav className="hidden md:flex gap-8 text-sm font-semibold tracking-wide heading-font">
           <a href="#slide-1" className="text-[#FF61A6]">HOME</a>
           <a href="#slide-3" className="opacity-50 hover:opacity-100 transition-opacity">SKILLS</a>
           <a href="#slide-4" className="opacity-50 hover:opacity-100 transition-opacity">PORTFOLIO</a>
           <a href="#slide-8" className="opacity-50 hover:opacity-100 transition-opacity">EXPERIENCE</a>
           <a href="#slide-2" className="opacity-50 hover:opacity-100 transition-opacity">CONTACT</a>
         </nav>
      </header>

      {/* Scrollspy / Dots Navigation */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {Array.from({ length: totalSlides }).map((_, idx) => {
          const sNum = idx + 1;
          const isActive = activeSlide === sNum;
          return (
            <button
               key={sNum}
               onClick={() => scrollToSlide(sNum)}
               aria-label={`Go to slide ${sNum}`}
               className={`transition-all duration-300 ease-out rounded-full ${
                 isActive ? 'w-2 h-8 bg-[#FF61A6]' : 'w-2 h-2 bg-black/10 hover:bg-black/20'
               }`}
            />
          );
        })}
      </div>

      <main className="w-full">
        <S1Hero />
        <S2Contact />
        <S3Skills />
        <S4Education />
        <S5Samsung />
        <S6Lemonade />
        <S7DDreamer />
        <S8WorkExp />
        <S9ExtraCur />
      </main>

      {/* Footer / Sidebar Bar */}
      <footer className="p-10 flex justify-between items-center bg-white/40 border-t border-black/5 relative z-10 w-full mt-auto">
        <div className="flex gap-12">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest heading-font">Based In</span>
            <span className="text-xs font-bold heading-font">Ho Chi Minh City, VN</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold opacity-40 uppercase tracking-widest heading-font">Let's Talk</span>
            <span className="text-xs font-bold heading-font">hthao.work@gmail.com</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center">
            <span className="text-[10px] font-bold font-lora italic">Ln</span>
          </div>
          <a href="#" className="px-8 py-3 bg-[#111111] text-white text-xs font-bold rounded-full tracking-widest hover:bg-[#FF61A6] transition-colors heading-font block">
            DOWNLOAD CV
          </a>
        </div>
      </footer>

    </div>
  );
}
