import React, { useState, useMemo, useEffect } from 'react';
import { calculateGrossYield, calculateNetYield, calculateAnnualCashFlow } from '../utils/FinancialMath.js';

const InputGroup = ({ id, label, value, onChange, placeholder, icon }) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            {icon}
        </div>
        <input 
            type="text" 
            id={id}
            value={value}
            onChange={onChange}
            className="w-full bg-slate-800/80 text-white p-3 pl-10 rounded-lg border border-slate-700 focus:ring-2 focus:ring-[#FFD700] focus:border-[#FFD700] transition"
            placeholder={placeholder}
        />
      </div>
    </div>
);

const ResultCard = ({ label, value, unit, color, animate }) => (
    <div className={`p-4 bg-slate-700/50 rounded-lg ${animate ? 'animate-pop' : ''}`}>
        <p className="text-sm uppercase tracking-wider text-gray-400">{label}</p>
        <p className={`text-4xl sm:text-5xl font-extrabold ${color}`}>
            {value}
            <span className="text-3xl sm:text-4xl opacity-80">{unit}</span>
        </p>
    </div>
);


const RentalYieldCalculator = () => {
  const [propertyValue, setPropertyValue] = useState('300000');
  const [monthlyRent, setMonthlyRent] = useState('2000');
  const [annualExpenses, setAnnualExpenses] = useState('5000');
  const [error, setError] = useState('');
  const [animateResults, setAnimateResults] = useState(false);

  const handleInputChange = (setter) => (e) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
        setter(value);
    }
  };
  
  const parsedValues = useMemo(() => {
    const pv = parseFloat(propertyValue);
    const mr = parseFloat(monthlyRent);
    const ae = parseFloat(annualExpenses);

    if (isNaN(pv) || isNaN(mr) || isNaN(ae) || pv <= 0) {
      setError('Please enter valid, positive numbers. Property value must be greater than zero.');
      return null;
    }
    setError('');
    return { propertyValue: pv, monthlyRent: mr, annualExpenses: ae };
  }, [propertyValue, monthlyRent, annualExpenses]);
  
  const annualRent = parsedValues ? parsedValues.monthlyRent * 12 : 0;

  const grossYield = useMemo(() => {
    if (!parsedValues) return 0;
    return calculateGrossYield(annualRent, parsedValues.propertyValue);
  }, [parsedValues, annualRent]);

  const netYield = useMemo(() => {
    if (!parsedValues) return 0;
    return calculateNetYield(annualRent, parsedValues.annualExpenses, parsedValues.propertyValue);
  }, [parsedValues, annualRent]);

  const annualCashFlow = useMemo(() => {
    if (!parsedValues) return 0;
    return calculateAnnualCashFlow(annualRent, parsedValues.annualExpenses);
  }, [parsedValues, annualRent]);

  useEffect(() => {
      if (parsedValues) {
          setAnimateResults(true);
          const timer = setTimeout(() => setAnimateResults(false), 300);
          return () => clearTimeout(timer);
      }
  }, [grossYield, netYield, annualCashFlow]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
  };
  
  const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
  const DollarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>;
  const ExpensesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" /></svg>;


  return (
    <section id="calculator-tool" className="w-full max-w-4xl mx-auto">
      <div className="bg-slate-900/60 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-2xl border border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-center md:text-left text-white">Financial Metrics</h2>
            <InputGroup 
              id="propertyValue"
              label="Property Purchase Price / Value"
              value={propertyValue}
              onChange={handleInputChange(setPropertyValue)}
              placeholder="e.g., 300000"
              icon={<HomeIcon />}
            />
             <InputGroup 
              id="monthlyRent"
              label="Monthly Rental Income"
              value={monthlyRent}
              onChange={handleInputChange(setMonthlyRent)}
              placeholder="e.g., 2000"
              icon={<DollarIcon />}
            />
            <InputGroup 
              id="annualExpenses"
              label="Annual Operating Expenses"
              value={annualExpenses}
              onChange={handleInputChange(setAnnualExpenses)}
              placeholder="e.g., 5000"
              icon={<ExpensesIcon />}
            />
          </div>

          <div className="flex flex-col text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Calculated Returns</h2>
            {error ? (
              <div className="text-red-300 p-4 bg-red-900/50 rounded-md flex-grow flex items-center justify-center">
                <p>{error}</p>
              </div>
            ) : (
              <div className="w-full space-y-6 flex-grow flex flex-col justify-center">
                <ResultCard 
                  label="Gross Rental Yield"
                  value={grossYield.toFixed(2)}
                  unit="%"
                  color="text-green-400"
                  animate={animateResults}
                />
                <ResultCard 
                  label="Net Rental Yield"
                  value={netYield.toFixed(2)}
                  unit="%"
                  color="text-blue-400"
                  animate={animateResults}
                />
                 <div className={`p-4 bg-slate-700/50 rounded-lg ${animateResults ? 'animate-pop' : ''}`}>
                  <p className="text-sm uppercase tracking-wider text-gray-400">Annual Cash Flow</p>
                  <p className="text-3xl sm:text-4xl font-bold text-white">{formatCurrency(annualCashFlow)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RentalYieldCalculator;