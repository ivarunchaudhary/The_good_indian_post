import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { ArticleCard } from '../components/ArticleCard';
import { AdSlot } from '../components/AdSlot';

export const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { searchArticles } = useContent();
  const results = searchArticles(query);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <span className="text-brand-red font-bold uppercase tracking-widest text-xs mb-2 block">Search Results</span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">"{query}"</h1>
        <div className="h-1 w-20 bg-brand-red mx-auto"></div>
        <p className="text-gray-500 dark:text-gray-400 mt-4 text-sm font-sans uppercase tracking-widest">{results.length} Matches Found</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
            {results.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 dark:bg-gray-800 rounded border border-gray-100 dark:border-gray-700 transition-colors">
                    <p className="font-serif text-xl text-gray-500 dark:text-gray-400 mb-2">We couldn't find anything for "{query}"</p>
                    <p className="text-sm text-gray-400 dark:text-gray-500">Try searching for a different keyword or author.</p>
                </div>
            ) : (
                <div className="space-y-8">
                    {results.map(article => (
                        <div key={article.id} className="border-b border-gray-100 dark:border-gray-800 pb-8 last:border-0 transition-colors">
                            <ArticleCard article={article} variant="horizontal" />
                        </div>
                    ))}
                </div>
            )}
        </div>

        <div className="lg:col-span-4">
             <AdSlot type="sidebar" />
             <div className="bg-brand-light dark:bg-gray-800 p-6 mt-8 transition-colors">
                <h4 className="font-bold text-gray-900 dark:text-white mb-2">Can't find what you're looking for?</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Browse our most popular categories.</p>
                <div className="flex flex-wrap gap-2">
                    {['News', 'Culture', 'Film'].map(tag => (
                        <a key={tag} href={`#/category/${tag}`} className="bg-white dark:bg-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 px-3 py-1 text-xs font-bold uppercase hover:bg-brand-red hover:text-white hover:border-brand-red transition-colors">
                            {tag}
                        </a>
                    ))}
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};