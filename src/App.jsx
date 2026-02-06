import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts';
import { StageSelectPage, PoemListPage, PoemDetailPage } from './pages';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StageSelectPage />} />
          <Route path="/list" element={<PoemListPage />} />
          <Route path="/poem/:id" element={<PoemDetailPage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
