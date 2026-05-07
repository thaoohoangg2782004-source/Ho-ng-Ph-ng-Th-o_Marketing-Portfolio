import React, { useState } from 'react';
import contentData from '../../data/contentData.json';

const S3Skills = () => {
  const { skills } = contentData;
  const [activeTechIdx, setActiveTechIdx] = useState(0);

  const parsedTechSkills = skills.bulletsCategory.Technical.map((skill) => {
     let imageSrcs: string[] = [];
     let fullName = '';
     let description = skill;
     
     if (skill.includes('SPSS')) {
       imageSrcs = [
         'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg/512px-Microsoft_Office_Excel_%282019%E2%80%93present%29.svg.png',
         'https://upload.wikimedia.org/wikipedia/commons/0/07/IBM_logo_black_and_white.svg'
       ];
       fullName = 'Market Research & Data Analysis';
     } else if (skill.includes('Linkedin')) {
       imageSrcs = ['https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg']; 
       fullName = 'Content Marketing and Marketing Strategy';
     } else if (skill.includes('Premiere')) {
       imageSrcs = [
         'https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg',
         'https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/capcut-logo-icon.svg'
       ];
       fullName = 'Video production & Editing'; 
     } else if (skill.includes('Canva')) {
       imageSrcs = ['https://upload.wikimedia.org/wikipedia/commons/0/08/Canva_icon_2021.svg'];
       fullName = 'Visual Design';
     }

     return { imageSrcs, fullName, description };
  });

  return (
    <section id="slide-3" className="min-h-screen w-full flex flex-col justify-center py-24 px-6 md:px-12 slide-section relative">
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <div className="max-w-7xl mx-auto w-full relative z-10">
         <div className="mb-12 text-center gsap-fade-up">
            <h2 className="text-4xl md:text-5xl font-extrabold text-[#111111] heading-font tracking-tight uppercase">
              {skills.primaryTitle}
            </h2>
            <p className="mt-4 text-xl text-gray-500 italic font-lora">
              {skills.secondaryTitle}
            </p>
         </div>

         {/* 3-Column Bento Grid */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 gsap-bento-stagger">
            
            {/* Column 1: Technical */}
            <div className="bento-card p-6 md:p-8 flex flex-col h-full bg-white relative overflow-hidden">
               <h3 className="text-2xl font-bold heading-font text-[#111111] mb-6 relative z-10">Technical Skills</h3>
               
               <div className="flex gap-3 overflow-x-auto pb-4 pt-2 snap-x hide-scrollbar scroll-smooth relative z-10">
                  {parsedTechSkills.map((skill, idx) => (
                    <button 
                        key={idx} 
                        onClick={() => setActiveTechIdx(idx)}
                        className={`flex-shrink-0 snap-center p-3 rounded-2xl border transition-all duration-300 flex items-center justify-center min-w-[72px] h-[64px] ${activeTechIdx === idx ? 'bg-white border-[#FF61A6] shadow-md -translate-y-1' : 'bg-[#F5F5F7] border-transparent opacity-60 hover:opacity-100 hover:bg-gray-100'}`}
                        aria-label={`Select ${skill.fullName}`}
                    >
                        <div className="flex gap-2">
                            {skill.imageSrcs.map((src, i) => (
                                <img key={i} src={src} alt="tool" className="h-8 max-w-[32px] object-contain filter drop-shadow-sm mix-blend-multiply" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                            ))}
                            {skill.imageSrcs.length === 0 && (
                                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold text-xs uppercase shadow-sm">
                                  {skill.description.charAt(0)}
                                </div>
                            )}
                        </div>
                    </button>
                  ))}
               </div>

               <div className="mt-4 bg-gray-50 rounded-xl p-6 border border-black/5 relative z-10 flex-grow flex flex-col">
                   <h4 className="text-[#FF61A6] font-plus-jakarta font-bold text-[10px] uppercase tracking-widest mb-3">{parsedTechSkills[activeTechIdx].fullName}</h4>
                   <p className="font-lora text-gray-700 leading-relaxed text-sm">
                       {parsedTechSkills[activeTechIdx].description}
                   </p>
               </div>
               
               {/* Decorative subtle background elements */}
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-gray-100 to-white rounded-full blur-2xl z-0 opacity-50 pointer-events-none"></div>
            </div>

            {/* Column 2: Certifications */}
            <div className="bento-card p-0 flex flex-col h-full bg-white overflow-hidden group">
               <div className="bg-[#111111] p-8 text-white relative">
                 <h3 className="text-2xl font-bold heading-font mb-2">Language</h3>
                 <p className="font-lora italic text-gray-300">{skills.bodyContent}</p>
                 <div className="absolute right-4 top-4 w-2 h-2 rounded-full bg-[#00FF00] animate-pulse"></div>
               </div>
               <div className="flex-grow p-8 flex flex-col items-center justify-center text-center bg-gradient-to-b from-white to-gray-50">
                  <div className="w-32 h-32 mb-6 rounded-[2rem] bg-indigo-50 flex items-center justify-center border border-indigo-100 shadow-sm relative group-hover:-translate-y-2 transition-transform duration-500">
                    <span className="text-xs text-indigo-400">LinkedIn Cert</span>
                  </div>
                  <h4 className="font-plus-jakarta font-bold text-gray-800">Content Marketing & Strategy</h4>
                  <p className="text-sm font-lora italic mt-2 text-gray-500">LinkedIn Certificate</p>
               </div>
            </div>

            {/* Column 3: Employability */}
            <div className="bento-card p-0 flex flex-col h-full bg-white overflow-hidden relative">
               <div className="h-48 bg-gray-100 w-full relative">
                 <img src={skills.images.abstract} alt="Abstract" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.classList.add('bg-gray-200') }} />
                 <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
               </div>
               <div className="p-8 md:p-10 relative z-10 -mt-10">
                 <h3 className="text-2xl font-bold heading-font text-[#111111] mb-6">Employability</h3>
                 <ul className="space-y-4 font-lora text-gray-700">
                    {skills.bulletsCategory.Employability.map((skill, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-[#FF61A6] mt-1">✦</span>
                        {idx === 0 ? (
                          <a 
                            href="#slide-5"
                            className="leading-relaxed cursor-pointer hover:text-[#FF61A6] transition-colors underline decoration-black/20 hover:decoration-[#FF61A6] underline-offset-4"
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById('slide-5')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                          >
                            {skill}
                          </a>
                        ) : (
                          <span className="leading-relaxed">{skill}</span>
                        )}
                      </li>
                    ))}
                 </ul>
               </div>
            </div>

         </div>
      </div>
    </section>
  );
};

export default S3Skills;
