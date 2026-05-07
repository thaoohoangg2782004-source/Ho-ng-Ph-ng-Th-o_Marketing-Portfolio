import React from 'react';
import contentData from '../../data/contentData.json';

const S5Samsung = () => {
  const project = contentData.projects.find((p) => p.id === 'samsung');
  if (!project) return null;

  return (
    <section id="slide-5" className="min-h-screen w-full flex items-center py-20 px-6 sm:px-10 xl:px-20 slide-section bg-[#F5F5F7] border-t border-black/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Text Area (Left - 65% ~ 8 cols) */}
        <div className="lg:col-span-8 flex flex-col justify-center gsap-slide-text pr-0 lg:pr-10 z-10">
           <div className="mb-6 flex flex-col items-start gap-4">
               <div className="flex flex-col gap-2 items-start">
                 {project.timeline && (
                   <div className="inline-flex px-4 py-1.5 bg-[#FF61A6] text-white text-[10px] sm:text-xs font-bold rounded-full tracking-widest uppercase shadow-sm">
                     <span className="opacity-80 mr-2">TIMELINE</span> {project.timeline}
                   </div>
                 )}
                 {(project as any).tags?.map((tag: string, idx: number) => (
                   <div key={idx} className="inline-flex px-4 py-1.5 bg-gray-200 text-[#111111] text-[13px] font-normal rounded-full shadow-sm" style={{ fontFamily: 'Verdana, sans-serif' }}>
                     {tag}
                   </div>
                 ))}
               </div>
               <h2 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-[#111111] heading-font tracking-tight uppercase leading-[1.05]">
                 {project.primaryTitle}
               </h2>
           </div>
           
           <p className="text-lg sm:text-xl font-lora text-gray-700 mb-10 leading-relaxed border-l-[3px] border-black/10 pl-6 max-w-3xl">
             {project.bodyContent.split(/\[Pill Highlight:(.*?)\]/g).map((part, i) => i % 2 === 1 ? (
               <span key={i} className="inline-flex mx-1 px-3 py-0.5 bg-[#FFD1E8] text-[#FF61A6] font-normal rounded-md whitespace-nowrap align-middle -mt-1 shadow-[0_2px_10px_rgba(255,97,166,0.15)]">
                 {part.trim()}
               </span>
             ) : (
               <span key={i}>{part}</span>
             ))}
           </p>
           
           {/* Metadata Stack */}
           <div className="flex flex-col gap-6 text-gray-800 font-plus-jakarta mt-2 max-w-3xl">
              {project.bulletPoints.map((point, index) => {
                const [label, ...rest] = point.split(':');
                const content = rest.join(':').trim();
                const scoreMatch = content.match(/\[(.*?)\]/);
                const mainContentParts = content.split(/\[.*?\]/);

                return (
                  <div key={index} className="flex flex-col gap-2 p-6 bg-white rounded-[24px] border border-black/5 shadow-[0px_12px_32px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-transform duration-300">
                    <span className="font-extrabold text-[#FF61A6] uppercase tracking-widest text-[10px]">{label.trim()}</span>
                    
                    <span className="text-sm text-gray-700 leading-relaxed font-plus-jakarta mt-1 block">
                      {mainContentParts[0].trim()}
                      {scoreMatch && (
                        <span className="inline-flex mx-1 px-2 py-1 bg-[#FFD1E8] text-[#FF61A6] text-[10px] font-bold rounded-md uppercase tracking-widest whitespace-nowrap">
                          {scoreMatch[1].replace('Pill Highlight:', '').trim()}
                        </span>
                      )}
                      {mainContentParts[1] && mainContentParts[1].trim()}
                    </span>
                  </div>
                )
              })}
           </div>
        </div>

        {/* Image Area (Right - 35% ~ 4 cols) */}
        <div className="lg:col-span-4 relative flex items-center justify-center h-[300px] lg:h-full min-h-[400px] bg-white rounded-[40px] shadow-[0px_20px_40px_rgba(0,0,0,0.04)] border border-black/5 p-12 gsap-slide-image z-10 w-full group">
           <img 
              src={project.images.logo} 
              alt="Brand Logo" 
              className="max-w-[75%] max-h-full object-contain filter drop-shadow-sm opacity-90 transition-transform duration-700 group-hover:scale-105" 
              onError={(e) => { 
                e.currentTarget.style.display = 'none'; 
                e.currentTarget.parentElement!.innerHTML = '<span class="text-xs font-bold text-gray-300 heading-font tracking-widest uppercase">BRAND LOGO</span>';
              }} 
           />
           {/* Decorative abstract elements */}
           <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full border border-[rgba(0,0,0,0.05)] bg-[rgba(255,255,255,0.4)] backdrop-blur-md -z-10 group-hover:scale-110 transition-transform duration-700"></div>
        </div>

      </div>
    </section>
  );
};

export default S5Samsung;
