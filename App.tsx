
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { InsumoList } from './pages/InsumoList';
import { InsumoForm } from './pages/InsumoForm';
import { TransactionManager } from './pages/TransactionManager';
import { ShoppingList } from './pages/ShoppingList';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/insumos" element={<InsumoList />} />
          <Route path="/insumos/new" element={<InsumoForm />} />
          <Route path="/insumos/edit/:id" element={<InsumoForm />} />
          <Route path="/transactions" element={<TransactionManager />} />
          <Route path="/shopping-list" element={<ShoppingList />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
