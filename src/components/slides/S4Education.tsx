import React from 'react';
import contentData from '../../data/contentData.json';

const S4Education = () => {
  const { education } = contentData;
  return (
    <section id="slide-4" className="min-h-screen w-full flex items-center py-20 px-6 sm:px-12 xl:px-24 slide-section">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Text Area (Left - 60%) */}
        <div className="lg:col-span-7 flex flex-col justify-center gsap-slide-text">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center p-2">
              <img src={education.images.logo} alt="RMIT" className="max-w-full max-h-full" onError={(e) => e.currentTarget.style.display = 'none'} />
            </div>
            <div>
              <p className="text-sm tracking-widest text-[#FF61A6] font-bold uppercase font-plus-jakarta mb-1">Education</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] heading-font tracking-tight uppercase">
                {education.primaryTitle}
              </h2>
            </div>
          </div>
          
          <h3 className="text-2xl font-lora italic text-gray-800 mb-6 border-l-4 border-[#FFD1E8] pl-6 py-2">
            {education.secondaryTitle}
          </h3>
          
          <p className="text-lg font-plus-jakarta font-medium text-gray-900 mb-8">
            {education.bodyContent}
          </p>
          
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
             <ul className="space-y-4 text-gray-700 font-lora text-lg leading-relaxed">
               {education.bulletPoints.map((point, index) => {
                 const colonIndex = point.indexOf(':');
                 const hasPrefix = colonIndex !== -1;
                 const prefix = hasPrefix ? point.substring(0, colonIndex + 1) : '';
                 const rest = hasPrefix ? point.substring(colonIndex + 1) : point;
                 return (
                   <li key={index} className="flex gap-4">
                     {index === 0 && (
                       <span className="shrink-0 w-6 h-6 rounded-full bg-[#FFD1E8] text-[#FF61A6] flex items-center justify-center text-sm font-bold mt-1">✓</span>
                     )}
                     <span className={index === 0 ? "" : "ml-10"}>
                       {hasPrefix && (
                         <strong className={`text-[#111111] ${index === 0 ? "font-bold no-underline" : "italic font-normal underline decoration-black/20"}`}>
                           {prefix}
                         </strong>
                       )}
                       {rest}
                     </span>
                   </li>
                 )
               })}
             </ul>
          </div>
        </div>

        {/* Image Area (Right - 40%) */}
        <div className="lg:col-span-5 relative flex flex-col h-full min-h-[500px] gsap-slide-image">
           <div className="w-full aspect-[4/5] rounded-[24px] overflow-hidden image-layer-mockup relative group flex-1 flex flex-col">
              <div className="absolute inset-0 bg-gray-200 animate-pulse -z-10"></div>
              <img src={education.images.mockup} alt="Mockup" className="w-full h-full object-cover absolute inset-0" />
           </div>
           
           {/* Decorative abstract elements */}
           <div className="absolute -bottom-8 lg:-left-8 -right-8 w-32 h-32 rounded-full border border-[rgba(0,0,0,0.05)] bg-[rgba(255,255,255,0.4)] backdrop-blur-md z-20 pointer-events-none"></div>
        </div>

      </div>
    </section>
  );
};

export default S4Education;
