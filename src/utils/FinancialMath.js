/**
 * Calculates the Gross Rental Yield of a property.
 * Gross Yield = (Annual Rent / Property Value) * 100
 * @param annualRent The total rental income for a year.
 * @param propertyValue The total purchase price or current market value of the property.
 * @returns The gross rental yield as a percentage. Returns 0 if propertyValue is 0 or less.
 */
export const calculateGrossYield = (annualRent, propertyValue) => {
  if (propertyValue <= 0) {
    return 0;
  }
  return (annualRent / propertyValue) * 100;
};

/**
 * Calculates the Net Rental Yield of a property.
 * Net Yield = ((Annual Rent - Annual Expenses) / Property Value) * 100
 * @param annualRent The total rental income for a year.
 * @param annualExpenses The total operating expenses for the year (e.g., taxes, insurance, maintenance).
 * @param propertyValue The total purchase price or current market value of the property.
 * @returns The net rental yield as a percentage. Returns 0 if propertyValue is 0 or less.
 */
export const calculateNetYield = (annualRent, annualExpenses, propertyValue) => {
  if (propertyValue <= 0) {
    return 0;
  }
  const netIncome = annualRent - annualExpenses;
  return (netIncome / propertyValue) * 100;
};

/**
 * Calculates the Annual Cash Flow of a property.
 * Annual Cash Flow = Annual Rent - Annual Expenses
 * @param annualRent The total rental income for a year.
 * @param annualExpenses The total operating expenses for the year.
 * @returns The annual cash flow in dollars.
 */
export const calculateAnnualCashFlow = (annualRent, annualExpenses) => {
  return annualRent - annualExpenses;
};