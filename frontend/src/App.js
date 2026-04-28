import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './Pages/login/Login';
import Posts from './Pages/Posts/Posts';
import Authors from './Pages/Authors/Authors';
import Categories from './Pages/Categoray/Categories';
import Comments from './Pages/Comments/Comments';
import Accounts from './Pages/Accounts/Accounts';
import Navbar from './components/Navbar';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user || localStorage.getItem('token') ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<PrivateRoute><Navbar /><Posts /></PrivateRoute>} />
          <Route path="/posts" element={<PrivateRoute><Navbar /><Posts /></PrivateRoute>} />
          <Route path="/authors" element={<PrivateRoute><Navbar /><Authors /></PrivateRoute>} />
          <Route path="/categories" element={<PrivateRoute><Navbar /><Categories /></PrivateRoute>} />
          <Route path="/comments" element={<PrivateRoute><Navbar /><Comments /></PrivateRoute>} />
          <Route path="/accounts" element={<PrivateRoute><Navbar /><Accounts /></PrivateRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
