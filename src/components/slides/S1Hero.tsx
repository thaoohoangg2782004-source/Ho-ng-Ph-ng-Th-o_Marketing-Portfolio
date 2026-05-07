import React from 'react';
import contentData from '../../data/contentData.json';

const S1Hero = () => {
  const { hero } = contentData;
  const nameWords = hero.primaryTitle.split(' ');
  const firstWords = nameWords.slice(0, -1);
  const lastWord = nameWords.slice(-1)[0];

  return (
    <section id="slide-1" className="min-h-screen w-full flex items-center justify-center py-20 px-6 sm:px-10 xl:px-20 slide-section relative">
      {/* Decorative Blur */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#FF61A6] rounded-full blur-[120px] opacity-10"></div>
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Left */}
        <div className="lg:col-span-7 flex flex-col justify-center pr-0 lg:pr-8 z-10 gsap-hero-text">
          <h2 className="text-xs font-bold tracking-[0.2em] text-[#FF61A6] mb-4 uppercase heading-font">
            {hero.secondaryTitle}
          </h2>
          <h1 className="text-6xl sm:text-7xl xl:text-[80px] font-extrabold text-[#111111] leading-[0.85] tracking-tighter heading-font uppercase mb-6">
            {firstWords.map((word, i) => (
              <span key={i} className="block">{word}</span>
            ))}
            <span className="block font-lora italic font-light capitalize text-[#111111]">{lastWord}</span>
          </h1>
          <p className="text-xl text-gray-600 font-lora max-w-md leading-relaxed">
            {hero.bodyContent}
          </p>
          
          <div className="mt-10 flex flex-wrap gap-4">
             {hero.bulletPoints.map((point, index) => {
               const parts = point.split(',');
               const category = parts[1] ? parts[1].trim() : 'Detail';
               const value = parts[0].trim();
               
               const innerContent = (
                 <>
                   <p className="text-[10px] text-gray-400 font-bold uppercase mb-1 tracking-widest">{category}</p>
                   <p className="font-bold text-sm heading-font text-[#111111]">{value}</p>
                 </>
               );

               const containerClass = "px-6 py-3 border border-black/5 bg-white rounded-2xl shadow-[0px_12px_32px_rgba(0,0,0,0.03)] transition-transform duration-300 hover:-translate-y-1 block";

               if (category === 'Education') {
                 return (
                   <a 
                     key={index} 
                     href="#slide-4"
                     className={containerClass}
                     onClick={(e) => {
                       e.preventDefault();
                       document.getElementById('slide-4')?.scrollIntoView({ behavior: 'smooth' });
                     }}
                   >
                     {innerContent}
                   </a>
                 );
               }

               return (
                 <div key={index} className={containerClass}>
                   {innerContent}
                 </div>
               );
             })}
          </div>
        </div>

        {/* Image Right */}
        <div className="lg:col-span-5 relative flex flex-col h-full min-h-[500px] gsap-hero-image">
          <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden bento-card border-black/5 relative group flex-1 flex flex-col">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src={hero.images.portrait} alt="Portrait" className="w-full h-full object-cover absolute inset-0 bg-gray-200" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            
            <div className="absolute top-6 right-6 z-20 w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
              <img src={hero.images.logo} alt="Logo" className="w-8 h-8" onError={(e) => { e.currentTarget.style.display = 'none' }} />
            </div>

            <div className="absolute bottom-6 left-6 z-20 text-white">
              <p className="text-[10px] uppercase tracking-widest font-bold opacity-80 heading-font">Portfolio Highlights</p>
              <h3 className="text-2xl font-bold font-lora italic">Selected Works '24-25</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default S1Hero;
