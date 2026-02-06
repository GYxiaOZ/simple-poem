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

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/simple-poem">
        <AnimatedRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
