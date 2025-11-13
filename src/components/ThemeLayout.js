import React, { useState } from 'react';

const Modal = ({ title, content, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-slate-900 border border-white/10 rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b border-white/10 sticky top-0 bg-slate-900/80 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-white">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl transition-transform duration-200 hover:rotate-90">&times;</button>
        </div>
        <div className="p-6 text-gray-300">
          {content}
        </div>
      </div>
    </div>
  );
};

const ThemeLayout = ({ children }) => {
  const [modalContent, setModalContent] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', content: <p>This Rental Yield Calculator is a powerful tool for real estate investors to quickly assess the profitability of a property. Built with modern web technologies for a seamless experience.</p> },
    { name: 'Contact', content: <p>For inquiries, please reach out to <a href="mailto:hsini.web@gmail.com" className="text-blue-400 hover:underline">hsini.web@gmail.com</a> or visit <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">doodax.com</a>.</p> },
    { name: 'Guide', content: <div><h3 className="font-bold text-lg mb-2">How to Use the Calculator:</h3><ul className="list-disc list-inside space-y-2"><li><strong>Property Purchase Price/Value:</strong> Enter the total cost of acquiring the property.</li><li><strong>Monthly Rental Income:</strong> Enter the gross rent you expect to collect each month.</li><li><strong>Annual Operating Expenses:</strong> Include costs like property taxes, insurance, maintenance, HOA fees, and property management fees. Do not include mortgage principal and interest if you want a pure property-level return.</li></ul></div> },
    { name: 'Privacy Policy', content: <p>Your data is processed locally in your browser and is never sent to our servers. We respect your privacy.</p> },
    { name: 'Terms of Service', content: <p>This tool is for informational purposes only and does not constitute financial advice. Please consult with a qualified professional before making any investment decisions.</p> },
    { name: 'DMCA', content: <p>If you believe that your copyrighted work has been copied in a way that constitutes copyright infringement, please contact us at <a href="mailto:hsini.web@gmail.com" className="text-blue-400 hover:underline">hsini.web@gmail.com</a>.</p> }
  ];

  const openModal = (link) => {
    setModalContent({ title: link.name, content: link.content });
    setIsMenuOpen(false);
  };

  const closeModal = () => {
    setModalContent(null);
  };

  return (
    <div className="relative min-h-screen font-sans text-white bg-transparent">
      <div className="stars"></div>
      <div className="twinkling"></div>
      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="py-4 px-4 sm:px-6 lg:px-8 bg-black/30 backdrop-blur-sm border-b border-white/10 sticky top-0 z-40">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold tracking-tight text-white">Rental Yield Calculator Pro</h1>
            <nav className="hidden md:flex space-x-4">
              {navLinks.map(link => (
                <button key={link.name} onClick={() => openModal(link)} className="text-gray-300 hover:text-[#FFD700] transition-colors">
                  {link.name}
                </button>
              ))}
            </nav>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(true)} className="p-2 rounded-md text-gray-300 hover:text-white hover:bg-slate-800">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              </button>
            </div>
          </div>
        </header>
        
        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50">
            <div className="fixed inset-0 bg-black/60" onClick={() => setIsMenuOpen(false)}></div>
            <div className="fixed top-0 right-0 bottom-0 w-64 bg-slate-900 p-4 animate-slide-in-right">
              <button onClick={() => setIsMenuOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl">&times;</button>
              <nav className="mt-12 flex flex-col space-y-4">
                {navLinks.map(link => (
                  <button key={link.name} onClick={() => openModal(link)} className="text-left text-lg text-gray-300 hover:text-[#FFD700] transition-colors p-2 rounded-md hover:bg-slate-800">
                    {link.name}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        )}

        <main className="flex-grow flex flex-col items-center w-full">
          {children}
        </main>

        <footer className="py-6 px-4 sm:px-6 lg:px-8 bg-black/50 backdrop-blur-sm mt-auto border-t border-white/10">
          <div className="container mx-auto text-center text-gray-400">
            <p className="mb-2">
              <span className="font-bold text-[#FFD700]">Powered by HSINI MOHAMED</span> | 
              <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors mx-2">GitHub</a>
            </p>
            <p>
              <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">doodax.com</a> |
              <a href="mailto:hsini.web@gmail.com" className="hover:text-white transition-colors ml-2">hsini.web@gmail.com</a>
            </p>
          </div>
        </footer>
      </div>
      {modalContent && <Modal title={modalContent.title} content={modalContent.content} onClose={closeModal} />}
    </div>
  );
};

export default ThemeLayout;