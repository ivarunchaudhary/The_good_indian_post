import React from 'react';
import { useParams } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { ArticleCard } from '../components/ArticleCard';
import { AdSlot } from '../components/AdSlot';

export const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const { getArticlesByCategory, articles } = useContent();

  const categoryArticles = categoryId ? getArticlesByCategory(categoryId) : [];
  
  // Trending logic (just taking random 3 for demo)
  const trending = articles.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <span className="text-brand-red font-bold uppercase tracking-widest text-xs mb-2 block">Category</span>
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">{categoryId}</h1>
        <div className="h-1 w-20 bg-brand-red mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-8">
          {categoryArticles.length > 0 ? (
            <div className="space-y-8">
              {categoryArticles.map(article => (
                <div key={article.id} className="border-b border-gray-100 dark:border-gray-800 pb-8 last:border-0 transition-colors">
                     <ArticleCard article={article} variant="horizontal" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-12">No articles found in this category.</p>
          )}
          
          <div className="mt-12 text-center">
             <button className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3 px-8 text-xs uppercase tracking-widest transition-colors">
                Load More
             </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4">
           <AdSlot type="sidebar" className="mb-8" />
           
           <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-6 sticky top-24 transition-colors">
              <h3 className="font-serif font-bold text-lg mb-6 border-b border-gray-200 dark:border-gray-600 pb-2 text-gray-900 dark:text-white">Trending Now</h3>
              <div className="space-y-6">
                {trending.map(article => (
                    <ArticleCard key={article.id} article={article} variant="compact" />
                ))}
              </div>

              <div className="mt-8 bg-brand-light dark:bg-gray-900 p-6 text-center">
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">Subscribe to our Newsletter</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Get the best of The Good Indian Post delivered to your inbox.</p>
                <input type="email" placeholder="Your email address" className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 dark:text-white p-2 text-sm mb-2 focus:outline-none focus:border-brand-red" />
                <button className="w-full bg-black text-white py-2 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors">Subscribe</button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};