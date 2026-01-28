import React, { useState } from 'react';
import { useContent } from '../contexts/ContentContext';
import { Category, Article } from '../types';

export const Admin: React.FC = () => {
  const { addArticle } = useContent();
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    category: Category.NEWS,
    author: '',
    excerpt: '',
    content: '',
    imageUrl: ''
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newArticle: Article = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      ...formData
    };
    addArticle(newArticle);
    setSuccess(true);
    setFormData({
        title: '',
        subtitle: '',
        category: Category.NEWS,
        author: '',
        excerpt: '',
        content: '',
        imageUrl: ''
    });
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="font-serif text-3xl font-bold mb-8 text-gray-900 dark:text-white">CMS: Add New Article</h1>
      
      {success && (
        <div className="bg-green-100 text-green-800 p-4 rounded mb-6 text-sm font-bold">
            Article published successfully! Check the Homepage or Category page.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-gray-800 p-8 border border-gray-200 dark:border-gray-700 shadow-sm rounded transition-colors">
        <div>
            <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Title</label>
            <input 
                required
                type="text" 
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-3 rounded focus:outline-none focus:border-brand-red font-serif text-lg" 
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
            />
        </div>

         <div>
            <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Subtitle (Optional)</label>
            <input 
                type="text" 
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-3 rounded focus:outline-none focus:border-brand-red" 
                value={formData.subtitle}
                onChange={e => setFormData({...formData, subtitle: e.target.value})}
            />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Category</label>
                <select 
                    className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-3 rounded focus:outline-none focus:border-brand-red"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as Category})}
                >
                    {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>
            <div>
                <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Author</label>
                <input 
                    required
                    type="text" 
                    className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-3 rounded focus:outline-none focus:border-brand-red" 
                    value={formData.author}
                    onChange={e => setFormData({...formData, author: e.target.value})}
                />
            </div>
        </div>

        <div>
            <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Image URL</label>
            <input 
                required
                placeholder="https://picsum.photos/800/600"
                type="text" 
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-3 rounded focus:outline-none focus:border-brand-red" 
                value={formData.imageUrl}
                onChange={e => setFormData({...formData, imageUrl: e.target.value})}
            />
        </div>

         <div>
            <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Excerpt (Summary)</label>
            <textarea 
                required
                rows={3}
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-3 rounded focus:outline-none focus:border-brand-red" 
                value={formData.excerpt}
                onChange={e => setFormData({...formData, excerpt: e.target.value})}
            />
        </div>

        <div>
            <label className="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Body (HTML Allowed)</label>
            <textarea 
                required
                rows={10}
                className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 dark:text-white p-3 rounded focus:outline-none focus:border-brand-red font-mono text-sm" 
                placeholder="<p>Write your article content here...</p>"
                value={formData.content}
                onChange={e => setFormData({...formData, content: e.target.value})}
            />
        </div>

        <button type="submit" className="w-full bg-brand-dark dark:bg-black text-white font-bold py-4 uppercase tracking-widest hover:bg-black dark:hover:bg-gray-900 transition-colors">
            Publish Article
        </button>
      </form>
    </div>
  );
};