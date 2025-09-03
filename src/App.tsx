import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import template components
import { CustomerFacing } from './templates/CustomerFacing';
import { AdminInterface } from './templates/AdminInterface';
import { LoginPage } from './pages/LoginPage';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Login route */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Protected admin routes */}
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute>
              <AdminInterface />
            </ProtectedRoute>
          } 
        />
        
        {/* Customer-facing routes */}
        <Route path="/*" element={<CustomerFacing />} />
      </Routes>
    </Router>
  );
}

export default App;