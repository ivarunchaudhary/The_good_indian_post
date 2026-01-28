import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Category } from '../types';
import { useTheme } from '../contexts/ThemeContext';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  // Custom nav order to match the depth of content
  const mainNavItems = [
      Category.NEWS,
      Category.STARTUP,
      Category.SUSTAINABILITY,
      Category.GOOD_INDIANS,
      Category.CULTURE,
      Category.FILM
  ];

  const allNavItems = Object.values(Category);

  useEffect(() => {
    const handleScroll = () => {
        setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsMobileMenuOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Top Bar - Minimal */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 text-[10px] py-2 px-4 tracking-widest uppercase text-gray-500 dark:text-gray-400 hidden md:block transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex space-x-6">
                 <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                 <span>Trending: Budget 2026, AI Startups, Winter Travel</span>
            </div>
            <div className="space-x-6">
                <Link to="/about" className="hover:text-brand-red transition-colors">About</Link>
                <Link to="/contact" className="hover:text-brand-red transition-colors">Advertise</Link>
                <Link to="/support" className="text-brand-red font-bold">Subscribe</Link>
                <Link to="/admin" className="hover:text-brand-red transition-colors">Sign In</Link>
            </div>
        </div>
      </div>

      {/* Header */}
      <header className={`border-b border-gray-200 dark:border-gray-800 sticky top-0 bg-white dark:bg-gray-900 z-50 transition-all duration-300 ${scrolled ? 'shadow-md py-2' : 'py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-800 dark:text-gray-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center md:justify-start w-full md:w-auto">
                <Link to="/" className="flex flex-col items-center md:items-start group">
                    <h1 className="font-serif text-3xl md:text-4xl font-black tracking-tight text-brand-dark dark:text-white leading-none">
                        The<span className="text-brand-red">Good</span>Indian.
                    </h1>
                </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center">
              <nav className="flex space-x-6 mr-6">
                {mainNavItems.map((item) => (
                  <Link
                    key={item}
                    to={`/category/${item}`}
                    className={`text-xs font-bold uppercase tracking-widest hover:text-brand-red transition-colors py-2 ${location.pathname.includes(item) ? 'text-brand-red' : 'text-gray-600 dark:text-gray-300'}`}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
              
              <div className="border-l border-gray-200 dark:border-gray-700 pl-6 flex items-center space-x-4">
                 {/* Theme Toggle */}
                 <button 
                    onClick={toggleTheme} 
                    className="p-2 text-gray-400 hover:text-brand-red dark:text-gray-300 dark:hover:text-brand-red transition-colors"
                    aria-label="Toggle Dark Mode"
                 >
                    {theme === 'light' ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    )}
                 </button>

                 <button onClick={() => navigate('/search')} className="text-gray-400 hover:text-brand-red dark:text-gray-300 dark:hover:text-brand-red transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </button>
                 <Link to="/support" className="bg-brand-red hover:bg-red-800 text-white text-xs font-bold px-4 py-2 uppercase tracking-widest transition-colors rounded-sm">
                    Support Us
                </Link>
              </div>
            </div>

            {/* Mobile Search/Theme Placeholder */}
             <div className="md:hidden flex items-center space-x-4">
                <button onClick={toggleTheme} className="text-gray-800 dark:text-gray-200 p-2">
                     {theme === 'light' ? (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    )}
                </button>
                <button onClick={() => navigate('/search')} className="text-gray-800 dark:text-gray-200 p-2">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </button>
             </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 absolute w-full left-0 top-full shadow-lg h-[calc(100vh-64px)] overflow-y-auto z-50">
            <div className="p-6 space-y-6">
               <div className="space-y-4">
                {allNavItems.map((item) => (
                    <Link
                    key={item}
                    to={`/category/${item}`}
                    className="block text-xl font-serif font-bold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                    >
                    {item}
                    </Link>
                ))}
               </div>
               
               <div className="pt-6">
                 <Link
                    to="/support"
                    className="block w-full bg-brand-red text-white text-center py-3 font-bold uppercase tracking-widest text-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                    >
                    Support / Donate
                 </Link>
               </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
                <div className="md:col-span-4">
                     <h2 className="font-serif text-2xl font-black text-brand-dark dark:text-white mb-4">The<span className="text-brand-red">Good</span>Indian.</h2>
                     <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6 font-sans">
                         A digital platform dedicated to stories that matter. We believe in the power of constructive journalism to inspire change and foster community.
                     </p>
                     <div className="flex space-x-4">
                        <a href="#" className="text-gray-400 hover:text-brand-red transition-colors"><span className="sr-only">Facebook</span><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
                        <a href="#" className="text-gray-400 hover:text-brand-red transition-colors"><span className="sr-only">Twitter</span><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-7.496 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg></a>
                     </div>
                </div>

                <div className="md:col-span-2">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-gray-100 mb-6">Explore</h3>
                    <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                        <li><Link to="/category/Startups" className="hover:text-brand-red transition-colors">Startups</Link></li>
                        <li><Link to="/category/Sustainability" className="hover:text-brand-red transition-colors">Sustainability</Link></li>
                        <li><Link to="/category/Travel" className="hover:text-brand-red transition-colors">Travel</Link></li>
                        <li><Link to="/category/Film" className="hover:text-brand-red transition-colors">Film Reviews</Link></li>
                    </ul>
                </div>

                <div className="md:col-span-2">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-gray-100 mb-6">Company</h3>
                     <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
                        <li><Link to="/about" className="hover:text-brand-red transition-colors">Our Story</Link></li>
                        <li><Link to="/careers" className="hover:text-brand-red transition-colors">Careers</Link></li>
                        <li><Link to="/privacy" className="hover:text-brand-red transition-colors">Privacy Policy</Link></li>
                        <li><Link to="/terms" className="hover:text-brand-red transition-colors">Terms of Use</Link></li>
                    </ul>
                </div>

                <div className="md:col-span-4">
                     <div className="bg-gray-50 dark:bg-gray-800 p-6 border border-gray-100 dark:border-gray-700 transition-colors">
                         <h3 className="text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-4">Subscribe to our newsletter</h3>
                         <form className="flex flex-col space-y-3">
                             <input type="email" placeholder="Enter your email" className="bg-white dark:bg-gray-700 dark:text-white border border-gray-200 dark:border-gray-600 px-4 py-3 text-sm focus:outline-none focus:border-brand-red" />
                             <button type="submit" className="bg-brand-dark dark:bg-black text-white font-bold uppercase tracking-widest text-xs py-3 hover:bg-black dark:hover:bg-gray-900 transition-colors">
                                 Subscribe
                             </button>
                         </form>
                     </div>
                </div>
            </div>
            
            <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-sans uppercase tracking-wider transition-colors">
                <p>&copy; {new Date().getFullYear()} The Good Indian Post. All rights reserved.</p>
                <div className="flex space-x-6 mt-4 md:mt-0">
                    <Link to="/sitemap" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">Sitemap</Link>
                    <Link to="/rss" className="hover:text-gray-600 dark:hover:text-gray-300 transition-colors">RSS</Link>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};