import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  variant?: 'vertical' | 'horizontal' | 'compact' | 'hero' | 'overlay' | 'minimal';
  rank?: number; // For numbered lists
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article, variant = 'vertical', rank }) => {
  
  if (variant === 'hero') {
    return (
      <Link to={`/article/${article.id}`} className="group block relative h-full">
        <div className="overflow-hidden h-96 md:h-[500px] w-full relative mb-4">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
        </div>
        <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full text-white">
             <span className="bg-brand-red text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 mb-3 inline-block">
              {article.category}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-2 group-hover:underline underline-offset-4 decoration-brand-gold">
              {article.title}
            </h2>
            {article.subtitle && (
                <p className="hidden md:block text-lg text-gray-200 font-serif italic mb-2">{article.subtitle}</p>
            )}
             <div className="flex items-center text-xs text-gray-300 font-sans uppercase tracking-wide mt-2">
                <span className="font-bold text-white mr-2">{article.author}</span>
                <span>• {article.date}</span>
            </div>
        </div>
      </Link>
    );
  }

  if (variant === 'overlay') {
     return (
      <Link to={`/article/${article.id}`} className="group block relative h-64 overflow-hidden rounded-sm">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors"></div>
        <div className="absolute bottom-0 left-0 p-6">
          <span className="text-brand-gold text-xs font-bold uppercase tracking-widest mb-1 block">
            {article.category}
          </span>
          <h3 className="text-white font-serif text-xl font-bold leading-tight">
            {article.title}
          </h3>
        </div>
      </Link>
     );
  }

  if (variant === 'compact') {
    return (
      <Link to={`/article/${article.id}`} className="group flex items-start gap-4 mb-6 border-b border-gray-100 dark:border-gray-800 pb-4 last:border-0 last:mb-0 last:pb-0 transition-colors">
        {rank && (
            <span className="text-4xl font-black text-gray-200 dark:text-gray-700 font-serif leading-none -mt-2 group-hover:text-brand-red transition-colors">
                {rank}
            </span>
        )}
        <div className="flex-1">
             <span className="text-brand-red text-[10px] font-bold uppercase tracking-widest mb-1 block">
              {article.category}
            </span>
            <h3 className="font-serif font-bold text-gray-900 dark:text-gray-100 group-hover:text-brand-red transition-colors text-sm sm:text-base leading-snug mb-1">
              {article.title}
            </h3>
            <span className="text-xs text-gray-500 dark:text-gray-400">{article.date}</span>
        </div>
        {!rank && (
            <div className="w-20 h-20 flex-shrink-0 bg-gray-100 dark:bg-gray-800">
                <img 
                src={article.imageUrl} 
                alt={article.title} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" 
                />
            </div>
        )}
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link to={`/article/${article.id}`} className="group grid grid-cols-1 sm:grid-cols-12 gap-6 mb-8 items-start">
        <div className="sm:col-span-4 aspect-video sm:aspect-auto sm:h-48 overflow-hidden relative">
           <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
          />
        </div>
        <div className="sm:col-span-8 flex flex-col justify-center">
          <span className="text-brand-red text-xs font-bold uppercase tracking-wider mb-2">
            {article.category}
          </span>
          <h3 className="font-serif text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-brand-red transition-colors mb-2 leading-tight">
            {article.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3 font-sans leading-relaxed">
            {article.excerpt}
          </p>
          <div className="flex items-center text-xs text-gray-500 dark:text-gray-500 font-sans uppercase tracking-wide">
             <span className="mr-2 font-bold text-gray-900 dark:text-gray-300">{article.author}</span>
             <span>• {article.date}</span>
          </div>
        </div>
      </Link>
    );
  }

  // Default Vertical
  return (
    <Link to={`/article/${article.id}`} className="group block h-full flex flex-col">
      <div className="aspect-[3/2] overflow-hidden mb-4 relative bg-gray-100 dark:bg-gray-800">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" 
        />
      </div>
      <div className="flex-1 flex flex-col">
        <span className="text-brand-red text-[10px] font-bold uppercase tracking-widest mb-2">
            {article.category}
        </span>
        <h3 className="font-serif text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-brand-red transition-colors mb-2 leading-tight">
          {article.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3 mb-4 flex-1 leading-relaxed">
          {article.excerpt}
        </p>
        <div className="mt-auto border-t border-gray-100 dark:border-gray-800 pt-3 flex justify-between items-center text-xs text-gray-500 dark:text-gray-500 font-sans uppercase transition-colors">
          <span className="font-bold text-gray-800 dark:text-gray-300">{article.author}</span>
          <span>{article.date}</span>
        </div>
      </div>
    </Link>
  );
};