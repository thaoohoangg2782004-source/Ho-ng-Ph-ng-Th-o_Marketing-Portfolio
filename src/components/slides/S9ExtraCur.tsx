import React from 'react';
import contentData from '../../data/contentData.json';

const S9ExtraCur = () => {
  const { extracurricular } = contentData;

  return (
    <section id="slide-9" className="min-h-[100vh] w-full flex items-center py-20 px-6 sm:px-12 slide-section relative bg-[#F5F5F7]">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
         
         {/* Left text area */}
         <div className="flex flex-col justify-center order-2 lg:order-1 gsap-slide-text lg:pr-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#111111] heading-font tracking-tight uppercase mb-6 leading-tight">
              {extracurricular.primaryTitle}
            </h2>
            
            <h3 className="font-lora italic text-2xl text-gray-800 mb-8 border-l-2 border-[#111111] pl-6">
              {extracurricular.secondaryTitle}
            </h3>
            
            <div className="space-y-6 font-lora text-lg text-gray-700 leading-relaxed mb-12">
               {extracurricular.bodyContent.split('\n').map((para, idx) => (
                 <p key={idx} className={idx === 0 ? "font-bold text-[#111111] font-plus-jakarta uppercase tracking-wide text-sm" : ""}>{para}</p>
               ))}
            </div>

            {/* Achievements minimal list */}
            <div className="border-t border-gray-200 pt-8">
              <h4 className="font-plus-jakarta font-bold text-xs uppercase tracking-widest text-[#FF61A6] mb-4">Achievements</h4>
              <ul className="space-y-3">
                 {extracurricular.bulletPoints.slice(1).map((pt, idx) => (
                   <li key={idx} className="flex gap-4 items-start">
                     <span className="font-plus-jakarta text-sm font-bold text-gray-300 mt-1">0{idx+1}</span>
                     <span className="font-lora">{pt}</span>
                   </li>
                 ))}
              </ul>
            </div>
         </div>

         {/* Right Image Composition */}
         <div className="relative h-full min-h-[600px] w-full order-1 lg:order-2 gsap-stagger-images">
             {/* Main Image */}
             <div className="absolute top-10 left-0 w-3/5 aspect-[4/5] image-layer-mockup z-10">
                <img src={extracurricular.images.live} alt="Live Performance" className="w-full h-full object-cover" />
             </div>

             {/* Top Right small */}
             <div className="absolute top-0 right-0 w-[45%] aspect-[16/9] image-layer-mockup z-20 shadow-2xl">
                <img src={extracurricular.images.bts} alt="BTS" className="w-full h-full object-cover" />
             </div>

             {/* Bottom Right metric block */}
             <div className="absolute bottom-10 right-10 w-[50%] aspect-square bg-[#111111] text-white rounded-[24px] z-30 p-8 flex flex-col justify-center items-center shadow-2xl border border-gray-800 transform rotate-2">
                <img src={extracurricular.images.metrics} alt="Metrics" className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none" />
                <div className="relative z-10 text-center space-y-4">
                   <div className="text-[#FF61A6] font-plus-jakarta font-black text-5xl">32.3%</div>
                   <div className="font-lora italic text-gray-300 text-sm">Facebook Followers</div>
                   <div className="w-8 h-[1px] bg-gray-600 mx-auto my-4"></div>
                   <div className="text-white font-plus-jakarta font-bold text-2xl">400 Tickets</div>
                   <div className="font-lora italic text-gray-400 text-xs uppercase">Sold out</div>
                </div>
             </div>
         </div>

      </div>
    </section>
  );
};

export default S9ExtraCur;
