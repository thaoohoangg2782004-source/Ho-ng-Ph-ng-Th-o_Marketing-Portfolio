import React from 'react';
import contentData from '../../data/contentData.json';

const S8WorkExp = () => {
  const { workExperience } = contentData;

  const getMetricNumber = (text: string) => {
    // try to extract percent e.g. "25%"
    const match = text.match(/\d+%/);
    return match ? match[0] : "";
  };

  return (
    <section id="slide-8" className="min-h-screen w-full flex items-center justify-center py-24 px-6 md:px-12 xl:px-24 slide-section">
      <div className="max-w-7xl mx-auto w-full">
         <div className="mb-12 flex flex-col items-center text-center gsap-fade-up border-b border-gray-200 pb-12">
            <p className="text-sm tracking-wide text-gray-400 font-bold uppercase font-plus-jakarta mb-4">Professional</p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#111111] heading-font tracking-tight uppercase">
              {workExperience.primaryTitle}
            </h2>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 gsap-bento-stagger">
            
            {/* Top Row: Spa Aesthetic & Text (Spans 12 cols, inside a single visual block or split) */}
            <div className="lg:col-span-8 bento-card overflow-hidden flex flex-col sm:flex-row relative group min-h-[350px]">
               <div className="w-full sm:w-1/2 h-full absolute right-0 top-0 hidden sm:block">
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10 w-2/3"></div>
                  <img src={workExperience.images.spa} alt="Spa" className="w-full h-full object-cover" />
               </div>
               
               <div className="w-full sm:w-2/3 p-8 lg:p-12 relative z-20 flex flex-col justify-center bg-white sm:bg-transparent">
                  <h3 className="font-lora italic text-2xl text-[#111111] mb-2">{workExperience.secondaryTitle}</h3>
                  <p className="font-plus-jakarta font-medium text-gray-500 text-sm mb-6 uppercase tracking-wider">Freelance & Dieu Hai Spa</p>
                  
                  <p className="font-lora text-gray-700 leading-relaxed max-w-md">
                    {workExperience.bodyContent.split('\n')[1]}
                  </p>
               </div>
               
               {/* Mobile image fallback */}
               <div className="sm:hidden w-full h-48 mt-auto">
                 <img src={workExperience.images.spa} alt="Spa" className="w-full h-full object-cover" />
               </div>
            </div>

            {/* Top Right: Metric 1 */}
            <div className="lg:col-span-4 bento-card p-8 flex flex-col justify-between bg-[#111111] text-white shadow-[0px_20px_40px_rgba(255,209,232,0.15)] group relative">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold tracking-widest opacity-50 uppercase heading-font">Growth</span>
                  <svg className="w-4 h-4 text-[#FF61A6]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                </div>
                <div>
                  <h4 className="font-plus-jakarta font-extrabold text-6xl md:text-7xl tracking-tighter text-[#FF61A6] mb-2">63%</h4>
                  <p className="font-lora italic text-white/70 text-sm leading-tight">Retention Rate</p>
                </div>
            </div>

            {/* Bottom Left: Metric 2 + Image */}
            <div className="lg:col-span-5 bento-card p-8 flex flex-col justify-between bg-white relative overflow-hidden">
               <div className="relative z-10">
                 <div className="flex justify-between items-start mb-12">
                   <span className="text-[10px] font-bold tracking-widest opacity-40 text-black uppercase heading-font">Expansion</span>
                 </div>
                 <div>
                   <h4 className="font-plus-jakarta font-extrabold text-6xl md:text-7xl tracking-tighter text-[#111111] mb-2">+25%</h4>
                   <p className="font-lora italic text-gray-500 text-sm leading-tight">New Customers acquired</p>
                 </div>
               </div>
               <img src={workExperience.images.metric} alt="Metric Graphic" className="absolute right-0 bottom-0 opacity-5 w-3/4 h-auto pointer-events-none" />
            </div>

            {/* Bottom Right: Video Timeline */}
            <div className="lg:col-span-7 bento-card overflow-hidden h-64 lg:h-auto relative group">
               <img src={workExperience.images.timeline} alt="Timeline" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                 <p className="font-plus-jakarta text-white font-bold tracking-widest uppercase">Video Editing Workflow</p>
               </div>
            </div>

         </div>
      </div>
    </section>
  );
};

export default S8WorkExp;
