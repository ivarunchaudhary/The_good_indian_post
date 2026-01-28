import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ContentProvider } from './contexts/ContentContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { CategoryPage } from './pages/CategoryPage';
import { ArticleDetail } from './pages/ArticleDetail';
import { Support } from './pages/Support';
import { Admin } from './pages/Admin';
import { Search } from './pages/Search';

const App: React.FC = () => {
  return (
    <ContentProvider>
      <ThemeProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:categoryId" element={<CategoryPage />} />
              <Route path="/article/:id" element={<ArticleDetail />} />
              <Route path="/search" element={<Search />} />
              <Route path="/support" element={<Support />} />
              <Route path="/admin" element={<Admin />} />
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </ThemeProvider>
    </ContentProvider>
  );
};

export default App;