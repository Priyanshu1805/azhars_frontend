import { Routes, Route } from 'react-router-dom';
import Navbar      from './components/Navbar';
import Footer      from './components/Footer';
import Home        from './pages/Home';
import Shop        from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart        from './pages/Cart';
import Login       from './pages/Login';
import Register    from './pages/Register';
import About       from './pages/About';
import Collections from './pages/Collections';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/"                    element={<Home />} />
          <Route path="/shop"                element={<Shop />} />
          <Route path="/shop/:id"            element={<ProductDetail />} />
          <Route path="/collections"         element={<Collections />} />
          <Route path="/collections/:slug"   element={<Shop />} />
          <Route path="/cart"                element={<Cart />} />
          <Route path="/login"               element={<Login />} />
          <Route path="/register"            element={<Register />} />
          <Route path="/about"               element={<About />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
