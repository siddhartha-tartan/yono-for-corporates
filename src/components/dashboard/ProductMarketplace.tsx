import React, { useState } from "react";
import { Package, Shield, LineChart, Banknote, CreditCard, Landmark, Coins, Home, Car } from "lucide-react";

export const ProductMarketplace: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Products', Icon: Package },
    { id: 'accounts', label: 'Accounts', Icon: Landmark },
    { id: 'deposits', label: 'Deposits', Icon: Coins },
    { id: 'cards', label: 'Cards', Icon: CreditCard },
    { id: 'loans', label: 'Loans', Icon: Banknote },
    { id: 'investments', label: 'Investments', Icon: LineChart },
    { id: 'insurance', label: 'Insurance', Icon: Shield },
  ];

  const products = [
    {
      id: 1,
      category: 'deposits',
      Icon: Landmark,
      name: 'Term Deposits (FD) & Recurring Deposits (RD)',
      description: 'Open, manage, and renew deposits digitally. Start RDs for goal-based saving and build stable returns over time.',
      rate: 'Up to 7.25% p.a. (indicative)',
      badge: 'Secure',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 2,
      category: 'deposits',
      Icon: Landmark,
      name: 'Public Provident Fund (PPF)',
      description: 'Long-term, tax-friendly savings for salaried employees with disciplined investing and government-backed security.',
      rate: 'Tax saving',
      badge: 'Long-term',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 3,
      category: 'accounts',
      Icon: CreditCard,
      name: 'SBI Salary Package Account',
      description: 'Upgrade to a salary package account with zero-balance benefits, higher limits, and simplified service requests.',
      rate: '₹0 balance (salary)',
      badge: 'Core',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 4,
      category: 'loans',
      Icon: Banknote,
      name: 'SBI Personal Loan (YONO)',
      description: 'Digital personal loan journey for eligible salaried customers with quick verification and flexible repayment.',
      rate: 'Pre‑approved available',
      badge: 'Fast',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 5,
      category: 'loans',
      Icon: Home,
      name: 'SBI Home Loan',
      description: 'Explore eligibility, estimate EMIs, and start your home loan application with guided documentation.',
      rate: 'EMI calculator',
      badge: 'Popular',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 6,
      category: 'loans',
      Icon: Car,
      name: 'SBI Auto Loan',
      description: 'Get a quick eligibility check for a car loan and track your application status from one place.',
      rate: 'Quick check',
      badge: 'Fast',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 7,
      category: 'cards',
      Icon: CreditCard,
      name: 'SBI Credit Cards (SBI Card)',
      description: 'Browse and apply for credit cards that fit your spending style—shopping, travel, dining, or everyday rewards.',
      rate: 'Rewards & offers',
      badge: 'Cards',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 8,
      category: 'investments',
      Icon: LineChart,
      name: 'SBI Mutual Fund SIP',
      description: 'Start SIPs for goals like travel, home, or retirement with a simple monthly plan and long-term discipline.',
      rate: 'Goal-based SIP',
      badge: 'Invest',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 9,
      category: 'investments',
      Icon: Landmark,
      name: 'National Pension System (NPS)',
      description: 'Retirement planning with tax benefits and long-term compounding. Track contributions and allocations.',
      rate: 'Tax benefits',
      badge: 'Retirement',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 10,
      category: 'insurance',
      Icon: Shield,
      name: 'SBI Life Insurance',
      description: 'Life cover options for salaried employees to protect your family’s future and support long-term goals.',
      rate: 'Life cover',
      badge: 'Protect',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    },
    {
      id: 11,
      category: 'insurance',
      Icon: Shield,
      name: 'SBI General Health Insurance',
      description: 'Health insurance plans for individuals and families—track coverage, renewals, and claims.',
      rate: 'Health cover',
      badge: 'Health',
      badgeColor: 'bg-[rgb(var(--brand-from-rgb)/0.10)] text-[var(--brand-from)] dark:bg-[rgb(var(--brand-from-rgb)/0.20)] dark:text-[var(--brand-from)]'
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Product Marketplace</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Explore financial products & services tailored for you</p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex overflow-x-auto gap-3 mb-8 pb-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all duration-300 ${
              selectedCategory === cat.id
                ? 'bg-primary text-white shadow-lg scale-105'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:scale-105'
            }`}
          >
            <span className="inline-flex items-center"><cat.Icon className="w-4 h-4 mr-1" /></span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-3 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="group bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full hover:border-[rgb(var(--brand-from-rgb)/0.20)]"
          >
            <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-700 flex items-center justify-center group-hover:bg-[rgb(var(--brand-from-rgb)/0.10)] transition-colors duration-300 group-hover:scale-110">
                  <product.Icon className="w-6 h-6 text-gray-600 dark:text-gray-300 group-hover:text-[var(--brand-from)] transition-colors" />
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${product.badgeColor} group-hover:shadow-sm transition-all`}>
                  {product.badge}
                </span>
            </div>

            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-[var(--brand-from)] transition-colors" title={product.name}>{product.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 line-clamp-2">{product.description}</p>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3 group-hover:bg-gray-100 dark:group-hover:bg-gray-700 transition-colors">
                 <p className="text-sm font-medium text-gray-900 dark:text-white">
                   {product.rate}
                 </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between group-hover:border-[rgb(var(--brand-from-rgb)/0.10)] transition-colors">
               <span className="text-sm font-medium text-gray-500 group-hover:text-[#222222] dark:group-hover:text-white transition-colors">View Details</span>
               <div className="w-8 h-8 rounded-full bg-gray-50 dark:bg-gray-700 flex items-center justify-center group-hover:bg-[#222222] group-hover:text-white transition-all duration-300 group-hover:rotate-45">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                 </svg>
               </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">No products found in this category</p>
        </div>
      )}
    </div>
  );
};
