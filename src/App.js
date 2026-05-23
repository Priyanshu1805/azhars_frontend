import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider }  from './context/CartContext';
import { AuthProvider }  from './context/AuthContext';
import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import Home        from './pages/Home';
import Shop        from './pages/Shop';
import RugDetail   from './pages/RugDetail';
import Cart        from './pages/Cart';
import Login       from './pages/Login';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/"           element={<Home />} />
            <Route path="/shop"       element={<Shop />} />
            <Route path="/collections" element={<Shop />} />
            <Route path="/rug/:id"    element={<RugDetail />} />
            <Route path="/cart"       element={<Cart />} />
            <Route path="/login"      element={<Login />} />
          </Routes>
          <Footer />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
