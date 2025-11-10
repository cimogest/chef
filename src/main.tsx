import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './App.tsx';
import HomePage from './pages/HomePage.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          {/* Les autres routes (ex: /restaurants, /profile) seront ajoutées ici */}
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
