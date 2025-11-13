import React from 'react';
import ThemeLayout from './components/ThemeLayout.js';
import RentalYieldCalculator from './components/RentalYieldCalculator.js';
import SeoArticle from './utils/SeoArticle.js';

const App = () => {
  return (
    <ThemeLayout>
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12 md:mb-16 animate-fade-in" style={{ animationDelay: '100ms' }}>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
                Unlock Your Property's Potential
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                Instantly calculate rental yield and cash flow with our simple, powerful, and beautifully designed financial tool.
            </p>
        </div>
        <div className="space-y-16 md:space-y-24">
          <div className="animate-fade-in" style={{ animationDelay: '300ms' }}>
            <RentalYieldCalculator />
          </div>
          <div className="animate-fade-in" style={{ animationDelay: '500ms' }}>
            <SeoArticle />
          </div>
        </div>
      </div>
    </ThemeLayout>
  );
};

export default App;