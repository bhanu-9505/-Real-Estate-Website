import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  X, 
  DollarSign, 
  Percent, 
  Calendar, 
  PieChart, 
  ShieldCheck, 
  Building, 
  Info,
  TrendingDown
} from 'lucide-react';
import { useProperty } from '../context/PropertyContext';

export const LoanCalculatorModal: React.FC = () => {
  const { isLoanCalcOpen, closeLoanCalc, loanCalcPreloadPrice } = useProperty();

  const [homePrice, setHomePrice] = useState<number>(1250000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.5);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [annualPropertyTaxRate, setAnnualPropertyTaxRate] = useState<number>(1.2);
  const [annualHomeInsurance, setAnnualHomeInsurance] = useState<number>(2400);
  const [monthlyHoa, setMonthlyHoa] = useState<number>(350);

  useEffect(() => {
    if (loanCalcPreloadPrice && loanCalcPreloadPrice > 0) {
      setHomePrice(loanCalcPreloadPrice);
    }
  }, [loanCalcPreloadPrice]);

  if (!isLoanCalcOpen) return null;

  const downPaymentAmount = (homePrice * downPaymentPercent) / 100;
  const loanPrincipal = homePrice - downPaymentAmount;

  // Monthly Interest Rate
  const monthlyRate = interestRate / 100 / 12;
  const totalPaymentsCount = loanTermYears * 12;

  // Monthly Principal & Interest (EMI formula)
  let monthlyPrincipalAndInterest = 0;
  if (monthlyRate > 0 && loanPrincipal > 0) {
    monthlyPrincipalAndInterest =
      (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, totalPaymentsCount)) /
      (Math.pow(1 + monthlyRate, totalPaymentsCount) - 1);
  } else if (totalPaymentsCount > 0) {
    monthlyPrincipalAndInterest = loanPrincipal / totalPaymentsCount;
  }

  const monthlyPropertyTax = (homePrice * (annualPropertyTaxRate / 100)) / 12;
  const monthlyInsurance = annualHomeInsurance / 12;
  const totalMonthlyPayment = monthlyPrincipalAndInterest + monthlyPropertyTax + monthlyInsurance + monthlyHoa;

  const totalCostOfLoan = monthlyPrincipalAndInterest * totalPaymentsCount;
  const totalInterestPaid = totalCostOfLoan - loanPrincipal;

  const piPercentage = Math.round((monthlyPrincipalAndInterest / totalMonthlyPayment) * 100) || 0;
  const taxPercentage = Math.round((monthlyPropertyTax / totalMonthlyPayment) * 100) || 0;
  const insPercentage = Math.round((monthlyInsurance / totalMonthlyPayment) * 100) || 0;
  const hoaPercentage = Math.round((monthlyHoa / totalMonthlyPayment) * 100) || 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex justify-center p-2 sm:p-4 lg:p-6 animate-in fade-in duration-200">
      
      <div 
        id="loan-calc-container"
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full my-auto overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white font-heading">
                Mortgage & Home Loan EMI Calculator
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Estimate your monthly payment, interest breakdowns, and amortization schedule.
              </p>
            </div>
          </div>

          <button
            onClick={closeLoanCalc}
            className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Inputs Column (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Home Price */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                <span>Home Purchase Price</span>
                <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400 font-heading">
                  ${homePrice.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={100000}
                max={10000000}
                step={25000}
                value={homePrice}
                onChange={e => setHomePrice(Number(e.target.value))}
                className="w-full accent-blue-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>$100k</span>
                <span>$2.5M</span>
                <span>$5M</span>
                <span>$10M+</span>
              </div>
            </div>

            {/* Down Payment */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                <span>Down Payment ({downPaymentPercent}%)</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  ${Math.round(downPaymentAmount).toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                step={5}
                value={downPaymentPercent}
                onChange={e => setDownPaymentPercent(Number(e.target.value))}
                className="w-full accent-blue-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
              />
              <div className="flex gap-2 mt-2">
                {[5, 10, 20, 30, 40].map(pct => (
                  <button
                    key={pct}
                    onClick={() => setDownPaymentPercent(pct)}
                    className={`flex-1 py-1 text-xs rounded-lg font-semibold transition-colors ${
                      downPaymentPercent === pct
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            {/* Loan Term & Interest Rate */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Loan Term (Years)
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {[15, 20, 30].map(term => (
                    <button
                      key={term}
                      onClick={() => setLoanTermYears(term)}
                      className={`py-2 text-xs font-bold rounded-xl transition-all ${
                        loanTermYears === term
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {term} Yrs
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Interest Rate (%)
                </label>
                <input
                  type="number"
                  step={0.1}
                  min={1}
                  max={15}
                  value={interestRate}
                  onChange={e => setInterestRate(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* Property Taxes & Insurance & HOA */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  Property Tax Rate (%)
                </label>
                <input
                  type="number"
                  step={0.1}
                  value={annualPropertyTaxRate}
                  onChange={e => setAnnualPropertyTaxRate(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  Home Ins. ($/yr)
                </label>
                <input
                  type="number"
                  step={100}
                  value={annualHomeInsurance}
                  onChange={e => setAnnualHomeInsurance(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  HOA ($/mo)
                </label>
                <input
                  type="number"
                  step={25}
                  value={monthlyHoa}
                  onChange={e => setMonthlyHoa(Number(e.target.value))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
                />
              </div>
            </div>

          </div>

          {/* Output Card Column (5 cols) */}
          <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-800/80 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-6">
            
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Estimated Monthly Payment
              </p>
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400 font-heading mt-1">
                ${Math.round(totalMonthlyPayment).toLocaleString()}
                <span className="text-sm font-normal text-slate-400">/month</span>
              </p>

              {/* Progress Bar Breakdown */}
              <div className="w-full h-3 rounded-full overflow-hidden flex mt-4 bg-slate-200 dark:bg-slate-700">
                <div style={{ width: `${piPercentage}%` }} className="bg-blue-600" title="Principal & Interest" />
                <div style={{ width: `${taxPercentage}%` }} className="bg-emerald-500" title="Property Tax" />
                <div style={{ width: `${insPercentage}%` }} className="bg-amber-500" title="Home Insurance" />
                <div style={{ width: `${hoaPercentage}%` }} className="bg-purple-500" title="HOA Fees" />
              </div>

              {/* Legend List */}
              <div className="space-y-2 mt-4 text-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-600" />
                    <span className="font-medium text-slate-700 dark:text-slate-300">Principal & Interest</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    ${Math.round(monthlyPrincipalAndInterest).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="font-medium text-slate-700 dark:text-slate-300">Property Taxes</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    ${Math.round(monthlyPropertyTax).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="font-medium text-slate-700 dark:text-slate-300">Homeowner's Insurance</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    ${Math.round(monthlyInsurance).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500" />
                    <span className="font-medium text-slate-700 dark:text-slate-300">HOA Dues</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    ${Math.round(monthlyHoa).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Total Loan Summary */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Total Loan Amount:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">${Math.round(loanPrincipal).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Total Interest Over {loanTermYears} Yrs:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">${Math.round(totalInterestPaid).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Total Payments:</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">${Math.round(totalCostOfLoan).toLocaleString()}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
