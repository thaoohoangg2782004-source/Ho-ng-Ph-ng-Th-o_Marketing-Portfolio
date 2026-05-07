import React from 'react';
import contentData from '../../data/contentData.json';

const S2Contact = () => {
  const { contact } = contentData;
  return (
    <section id="slide-2" className="min-h-screen w-full relative flex items-center justify-center py-24 px-6 slide-section">
      {/* Background with 20% opacity */}
      <div className="absolute inset-0 z-0 overflow-hidden">
         <img src={contact.images.background} alt="Workspace" className="w-full h-full object-cover opacity-20" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.style.backgroundColor = '#e0e0e0' }} />
      </div>
      
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        <div className="mb-16 text-center gsap-fade-up">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#111111] heading-font tracking-tight uppercase">
            {contact.primaryTitle}
          </h2>
          <p className="mt-4 text-xl text-gray-500 italic font-lora">
            {contact.secondaryTitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-4xl mx-auto gsap-bento-stagger">
          {contact.bulletPoints.map((item, index) => (
            <div key={index} className="bento-card-small bento-card p-6 max-w-[220px] mx-auto w-full flex flex-col items-center justify-center text-center space-y-4 aspect-square bg-white/90 backdrop-blur-md">
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-xs text-gray-400">
                <img src={item.icon} alt="Icon" className="w-6 h-6 opacity-70" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              </div>
              {item.link ? (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className="font-plus-jakarta font-medium text-gray-800 hover:text-[#FF61A6] transition-colors break-words w-full">
                  {item.text}
                </a>
              ) : (
                <span className="font-plus-jakarta font-medium text-gray-800 break-words w-full">
                  {item.text}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default S2Contact;
