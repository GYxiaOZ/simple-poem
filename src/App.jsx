import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './contexts';
import { PageTransition } from './components';
import { StageSelectPage, PoemListPage, PoemDetailPage } from './pages';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition>
            <StageSelectPage />
          </PageTransition>
        } />
        <Route path="/list" element={
          <PageTransition>
            <PoemListPage />
          </PageTransition>
        } />
        <Route path="/poem/:id" element={
          <PageTransition>
            <PoemDetailPage />
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  );
}

/**
 * 获取路由的 basename
 * 从环境变量读取，开发环境使用 /，生产环境使用 /simple-poem
 * @returns {string} basename 值
 */
function getBasename() {
  return import.meta.env.VITE_BASENAME || '/';
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename={getBasename()}>
        <AnimatedRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
