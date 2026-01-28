import React from 'react';
import { useContent } from '../contexts/ContentContext';
import { ArticleCard } from '../components/ArticleCard';
import { AdSlot } from '../components/AdSlot';
import { Link } from 'react-router-dom';
import { Category } from '../types';

export const Home: React.FC = () => {
  const { articles } = useContent();
  
  // Logic to find featured and latest
  const featuredArticle = articles.find(a => a.featured) || articles[0];
  const topPicks = articles.filter(a => a.id !== featuredArticle.id).slice(0, 4);
  
  // Spotlight Section (Good Indians)
  const spotlightArticles = articles.filter(a => a.category === Category.GOOD_INDIANS).slice(0, 2);
  
  // Startups (Founder First)
  const startupArticles = articles.filter(a => a.category === Category.STARTUP).slice(0, 3);

  // Sustainability & Living
  const livingArticles = articles.filter(a => 
    a.category === Category.SUSTAINABILITY || 
    a.category === Category.TRAVEL || 
    a.category === Category.FOOD
  ).slice(0, 4);
  
  // Culture / Visual Stories
  const cultureArticles = articles.filter(a => a.category === Category.CULTURE || a.category === Category.FILM).slice(0, 4);

  // Global / Leadership
  const globalArticles = articles.filter(a => a.category === Category.GLOBAL_INDIANS);

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      <AdSlot type="banner" className="max-w-7xl mx-auto my-4" />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Feature */}
          <div className="lg:col-span-8">
            <ArticleCard article={featuredArticle} variant="hero" />
          </div>

          {/* Top Picks Sidebar */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="flex items-center justify-between mb-6 border-b-2 border-black dark:border-white pb-2 transition-colors">
                <h3 className="font-sans font-black uppercase tracking-tighter text-2xl text-gray-900 dark:text-white">Top Picks</h3>
                <Link to="/search?q=" className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 hover:text-brand-red">View All</Link>
            </div>
            <div className="flex-1 space-y-6">
                {topPicks.map((article, index) => (
                    <ArticleCard key={article.id} article={article} variant="compact" rank={index + 1} />
                ))}
            </div>
            
             <div className="mt-8 bg-gray-50 dark:bg-gray-800 p-6 text-center border border-gray-100 dark:border-gray-700 transition-colors">
                <h4 className="font-serif font-bold text-lg mb-1 text-gray-900 dark:text-white">The Daily Digest</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Subscribe for curated stories.</p>
                <div className="flex gap-2">
                    <input type="email" placeholder="Email" className="w-full text-xs p-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-brand-red outline-none" />
                    <button className="bg-brand-dark dark:bg-black text-white text-xs font-bold px-3 uppercase hover:bg-black transition-colors">Sign Up</button>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder First / Startups Section */}
      {startupArticles.length > 0 && (
          <section className="bg-yellow-50 dark:bg-yellow-900/10 py-16 border-y border-yellow-100 dark:border-yellow-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                     <span className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-2 block">Innovation</span>
                     <h2 className="font-black text-4xl md:text-5xl text-gray-900 dark:text-white mb-2">Founder First</h2>
                     <p className="text-gray-600 dark:text-gray-400 font-serif italic">Stories from the startup trenches.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {startupArticles.map(article => (
                        <div key={article.id} className="bg-white dark:bg-gray-900 p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                             <ArticleCard article={article} variant="vertical" />
                        </div>
                    ))}
                </div>
            </div>
          </section>
      )}

      {/* Conversations / Featured Series Strip */}
      <section className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 py-12 transition-colors">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex items-center mb-8">
                 <h2 className="font-serif text-3xl font-bold text-gray-900 dark:text-white mr-4">Featured Series</h2>
                 <div className="h-px bg-gray-300 dark:bg-gray-600 flex-1"></div>
                 <Link to="/category/Film" className="ml-4 text-brand-red text-xs font-bold uppercase tracking-widest">See All</Link>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {cultureArticles.slice(0, 3).map(article => (
                     <div key={article.id} className="bg-white dark:bg-gray-900 p-4 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-all">
                         <div className="h-48 overflow-hidden mb-4 bg-gray-200 dark:bg-gray-800">
                             <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
                         </div>
                         <span className="text-brand-red text-[10px] font-bold uppercase tracking-widest">{article.category}</span>
                         <h3 className="font-serif font-bold text-lg mt-1 mb-2 leading-tight text-gray-900 dark:text-gray-100">
                             <Link to={`/article/${article.id}`} className="hover:text-brand-red transition-colors">
                                {article.title}
                             </Link>
                         </h3>
                         <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">{article.excerpt}</p>
                     </div>
                 ))}
             </div>
         </div>
      </section>

      {/* Spotlight Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-3">
                <h2 className="font-black text-5xl md:text-6xl tracking-tighter text-brand-red mb-4 vertical-rl transform lg:-rotate-180 lg:writing-mode-vertical origin-center">
                    SpotLight
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-4 font-serif italic">
                    Illuminating stories of resilience and change from across the nation.
                </p>
                <Link to="/category/Good Indians" className="inline-block mt-6 border-b-2 border-brand-red pb-1 text-sm font-bold uppercase tracking-widest hover:text-brand-red dark:text-gray-200">
                    Read More
                </Link>
            </div>
            <div className="lg:col-span-9">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {spotlightArticles.map(article => (
                        <ArticleCard key={article.id} article={article} variant="vertical" />
                    ))}
                    {/* Fallback if not enough spotlight articles */}
                    {spotlightArticles.length < 2 && topPicks.slice(0, 2 - spotlightArticles.length).map(article => (
                         <ArticleCard key={article.id} article={article} variant="vertical" />
                    ))}
                </div>
            </div>
        </div>
      </section>
      
      {/* Sustainability & Living Grid */}
      {livingArticles.length > 0 && (
         <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-100 dark:border-gray-800">
             <div className="flex justify-between items-end mb-8">
                <h2 className="font-serif text-3xl font-bold text-gray-900 dark:text-white">Sustainable Living & Travel</h2>
                <Link to="/category/Sustainability" className="text-brand-red text-xs font-bold uppercase tracking-widest">More Stories</Link>
             </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {livingArticles.map(article => (
                     <ArticleCard key={article.id} article={article} variant="vertical" />
                 ))}
             </div>
         </section>
      )}

      {/* Full Width Banner Ad */}
      <AdSlot type="in-content" className="max-w-4xl mx-auto my-8" />

      {/* Leadership Lens / Global Indians */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
         <div className="text-center mb-12">
             <h2 className="font-serif text-4xl font-bold text-gray-900 dark:text-white mb-2">Leadership Lens</h2>
             <div className="w-16 h-1 bg-black dark:bg-white mx-auto"></div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {globalArticles.length > 0 ? globalArticles.map(article => (
                 <ArticleCard key={article.id} article={article} variant="vertical" />
             )) : topPicks.map(article => ( // Fallback
                 <ArticleCard key={article.id} article={article} variant="vertical" />
             ))}
         </div>
      </section>

      {/* Culture Dark Section */}
      <section className="bg-brand-dark text-white py-20 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-10">
                 <div>
                    <span className="text-brand-gold text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Lifestyle</span>
                    <h2 className="font-serif text-4xl font-bold text-white">Culture & Arts</h2>
                 </div>
                 <Link to="/category/Culture" className="text-gray-400 hover:text-white text-sm font-bold border border-gray-600 px-4 py-2 hover:border-white transition-all">
                    View All
                 </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {cultureArticles.map((article, idx) => (
                    <div key={article.id} className={`${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                         <ArticleCard article={article} variant="overlay" />
                    </div>
                ))}
            </div>
        </div>
      </section>
      
    </div>
  );
};