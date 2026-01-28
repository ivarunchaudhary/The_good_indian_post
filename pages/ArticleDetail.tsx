import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useContent } from '../contexts/ContentContext';
import { AdSlot } from '../components/AdSlot';
import { ArticleCard } from '../components/ArticleCard';
import { summarizeArticle } from '../services/geminiService';

export const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getArticleById, articles } = useContent();
  const [summary, setSummary] = useState<string | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [copied, setCopied] = useState(false);

  const article = id ? getArticleById(id) : undefined;
  
  // Related articles logic: Same category, not current article, max 3
  const relatedArticles = articles
    .filter(a => a.category === article?.category && a.id !== article?.id)
    .slice(0, 3);

  if (!article) {
    return <div className="text-center py-20 dark:text-white">Article not found</div>;
  }

  const handleAISummarize = async () => {
    setIsSummarizing(true);
    const result = await summarizeArticle(article.content);
    setSummary(result);
    setIsSummarizing(false);
  };

  const handleShare = (platform: 'twitter' | 'facebook' | 'copy') => {
    const url = window.location.href;
    const text = `Check out "${article.title}" on The Good Indian Post`;
    
    if (platform === 'twitter') {
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'facebook') {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'copy') {
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Article Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <Link to={`/category/${article.category}`} className="text-brand-red font-bold uppercase tracking-widest text-xs mb-4 inline-block">
            {article.category}
        </Link>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            {article.title}
        </h1>
        {article.subtitle && (
            <p className="font-serif text-xl md:text-2xl text-gray-500 dark:text-gray-300 italic mb-8">
                {article.subtitle}
            </p>
        )}
        <div className="flex items-center justify-center text-xs text-gray-500 dark:text-gray-400 font-sans uppercase tracking-wide border-y border-gray-100 dark:border-gray-800 py-4">
             <span className="font-bold text-gray-900 dark:text-white mr-2">By {article.author}</span>
             <span className="mx-2">|</span>
             <span>{article.date}</span>
        </div>
      </div>

      {/* Hero Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-auto max-h-[600px] object-cover"
        />
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 text-right italic">Image Source: Unsplash / Representative</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-8 lg:col-start-3">
           {/* Gemini Summary Section */}
           <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 p-6 mb-8 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                 <h4 className="font-bold text-blue-900 dark:text-blue-200 flex items-center">
                   <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                   AI Summary
                 </h4>
                 {!summary && (
                    <button 
                        onClick={handleAISummarize} 
                        disabled={isSummarizing}
                        className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {isSummarizing ? 'Thinking...' : 'Generate Summary'}
                    </button>
                 )}
              </div>
              
              {summary && (
                  <p className="text-blue-800 dark:text-blue-100 text-sm leading-relaxed italic animate-fade-in">
                      "{summary}"
                  </p>
              )}
              {!summary && !isSummarizing && (
                  <p className="text-blue-400 dark:text-blue-300 text-xs">Click to generate a quick summary using Google Gemini.</p>
              )}
           </div>

           {/* Related Posts Inline Section */}
           {relatedArticles.length > 0 && (
             <div className="mb-10 bg-gray-50 dark:bg-gray-800 p-6 rounded border border-gray-100 dark:border-gray-700">
                <h4 className="font-bold text-gray-900 dark:text-white mb-6 uppercase text-xs tracking-widest border-b border-gray-200 dark:border-gray-600 pb-2">Related Posts</h4>
                <div className="space-y-2">
                  {relatedArticles.map(art => (
                      <div key={art.id} className="last:mb-0">
                          <ArticleCard article={art} variant="compact" />
                      </div>
                  ))}
                </div>
             </div>
           )}

           <div 
             className="prose prose-lg prose-red dark:prose-invert max-w-none font-serif text-gray-800 dark:text-gray-200 leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-brand-red first-letter:mr-3 first-letter:float-left"
             dangerouslySetInnerHTML={{ __html: article.content }} 
           />

           <div className="my-12 flex space-x-4 justify-center">
              <button onClick={() => handleShare('twitter')} className="bg-gray-100 dark:bg-gray-800 hover:bg-[#1DA1F2] hover:text-white text-gray-600 dark:text-gray-300 px-6 py-2 rounded-full text-sm font-bold transition-colors flex items-center">
                   Twitter
              </button>
              <button onClick={() => handleShare('facebook')} className="bg-gray-100 dark:bg-gray-800 hover:bg-[#4267B2] hover:text-white text-gray-600 dark:text-gray-300 px-6 py-2 rounded-full text-sm font-bold transition-colors flex items-center">
                   Facebook
              </button>
              <button onClick={() => handleShare('copy')} className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 px-6 py-2 rounded-full text-sm font-bold transition-colors flex items-center">
                   {copied ? 'Copied!' : 'Copy Link'}
              </button>
           </div>
           
           <AdSlot type="banner" className="mb-12" />

           {/* Support CTA */}
           <div className="bg-brand-dark dark:bg-black text-white p-8 text-center rounded-sm">
             <h3 className="font-serif text-2xl font-bold mb-4">Support The Good Indian Post</h3>
             <p className="mb-6 text-gray-300">If you enjoyed this article, please consider supporting our independent journalism.</p>
             <Link to="/support" className="inline-block bg-brand-red hover:bg-red-700 text-white font-bold py-3 px-8 text-sm uppercase tracking-widest transition-colors">
                Contribute
             </Link>
           </div>
        </div>
      </div>
      
      {/* Bottom padding for page balance */}
      <div className="h-20"></div>
    </div>
  );
};