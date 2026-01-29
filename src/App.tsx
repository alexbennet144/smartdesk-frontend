import React from 'react';
import AppLayout from './components/layout/AppLayout';
import AppRouter from './routes/AppRouter';

const App: React.FC = () => (
  <AppLayout>
    <AppRouter />
  </AppLayout>
);

export default App;
