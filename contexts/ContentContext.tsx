import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Article } from '../types';
import { INITIAL_ARTICLES } from '../constants';

interface ContentContextType {
  articles: Article[];
  addArticle: (article: Article) => void;
  getArticlesByCategory: (category: string) => Article[];
  getArticleById: (id: string) => Article | undefined;
  searchArticles: (query: string) => Article[];
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

interface ContentProviderProps {
  children: ReactNode;
}

export const ContentProvider: React.FC<ContentProviderProps> = ({ children }) => {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);

  const addArticle = (article: Article) => {
    setArticles((prev) => [article, ...prev]);
  };

  const getArticlesByCategory = (category: string) => {
    return articles.filter((art) => art.category === category);
  };

  const getArticleById = (id: string) => {
    return articles.find((art) => art.id === id);
  };

  const searchArticles = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return articles.filter((art) => 
      art.title.toLowerCase().includes(lowerQuery) || 
      art.excerpt.toLowerCase().includes(lowerQuery) ||
      art.content.toLowerCase().includes(lowerQuery) ||
      art.author.toLowerCase().includes(lowerQuery)
    );
  };

  return (
    <ContentContext.Provider value={{ articles, addArticle, getArticlesByCategory, getArticleById, searchArticles }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};