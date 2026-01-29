  import React from 'react';
  import {  Routes, Route } from 'react-router-dom';
  import HomePage from '../pages/Home/HomePage';
  import AboutPage from '../pages/About/AboutPage';
  import NotFoundPage from '../pages/NotFound/NotFoundPage';
  import ProtectedRoute from './ProtectedRoute';
import CallbackPage from '../features/auth/pages/CallbackPage';
import LoginPage from '../features/auth/pages/LoginPage';

  const AppRouter: React.FC = () => (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/callback" element={<CallbackPage />} />
      <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
         <Route path="about" element={<ProtectedRoute><AboutPage /></ProtectedRoute>} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
  );

  export default AppRouter;
