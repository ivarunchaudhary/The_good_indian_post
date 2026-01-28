import React from 'react';

export const Support: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="bg-brand-dark text-white py-20 text-center">
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">Power Real Stories</h1>
        <p className="max-w-2xl mx-auto text-xl text-gray-300 font-serif italic">
          "Journalism is what maintains democracy. It is the force for progressive social change."
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
                <h2 className="font-bold text-2xl mb-4 text-brand-red">Our Mission</h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    The Good Indian Post focuses on human-interest stories that often get lost in the noise of breaking news. We believe in slow journalism—stories that take time to research, write, and read.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    By supporting us, you enable us to pay our writers fairly, keep our platform ad-lite, and focus on stories that bring communities together.
                </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-8 rounded-lg transition-colors">
                <h3 className="font-bold text-xl mb-6 text-center text-gray-900 dark:text-white">Make a Contribution</h3>
                
                <div className="space-y-4 mb-6">
                    <button className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:border-brand-red py-3 text-lg font-bold text-gray-700 dark:text-gray-200 hover:text-brand-red transition-colors rounded">
                        ₹ 500
                    </button>
                    <button className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:border-brand-red py-3 text-lg font-bold text-gray-700 dark:text-gray-200 hover:text-brand-red transition-colors rounded">
                        ₹ 1,000
                    </button>
                    <button className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:border-brand-red py-3 text-lg font-bold text-gray-700 dark:text-gray-200 hover:text-brand-red transition-colors rounded">
                        ₹ 5,000
                    </button>
                    <input type="number" placeholder="Custom Amount (₹)" className="w-full border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white p-3 rounded text-center focus:outline-none focus:border-brand-red" />
                </div>
                
                <button className="w-full bg-brand-red text-white font-bold py-4 uppercase tracking-widest hover:bg-red-800 transition-colors shadow-lg">
                    Donate via Razorpay
                </button>
                <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-4">
                    Secured by Razorpay. All donations are tax-deductible under 80G.
                </p>
            </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-12 transition-colors">
            <h3 className="font-serif text-2xl font-bold mb-8 text-center text-gray-900 dark:text-white">Frequently Asked Questions</h3>
            <div className="space-y-6 max-w-2xl mx-auto">
                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Can I cancel my monthly subscription?</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Yes, you can cancel anytime from your profile dashboard or by emailing support@goodindianpost.com.</p>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Do you accept international cards?</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">Yes, our payment gateway supports all major international credit and debit cards.</p>
                </div>
                <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Where does the money go?</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">80% goes directly to editorial costs (writers, photographers, editors), and 20% covers server costs and technical maintenance.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};