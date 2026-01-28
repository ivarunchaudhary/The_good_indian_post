export enum Category {
  NEWS = 'News',
  GOOD_INDIANS = 'Good Indians',
  GLOBAL_INDIANS = 'Global Indians',
  CULTURE = 'Culture',
  LITERATURE = 'Literature',
  FILM = 'Film'
}

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  category: Category;
  author: string;
  date: string;
  imageUrl: string;
  excerpt: string;
  content: string; // HTML-like string or rich text
  featured?: boolean;
}

export interface AdProps {
  type: 'banner' | 'sidebar' | 'in-content';
  className?: string;
}