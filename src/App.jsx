import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  return (
     <BrowserRouter>
      <Navbar />

   <Routes>

  <Route path="/" element={<Home />} />

  <Route path="/shop" element={<Shop />} />

  <Route
    path="/product/:id"
    element={<ProductDetails />}
  />

  <Route
    path="/cart"
    element={<Cart />}
  />

  <Route
    path="/wishlist"
    element={<Wishlist />}
  />

  <Route
    path="/login"
    element={<Login />}
  />

  <Route
    path="/register"
    element={<Register />}
  />

  <Route
    path="/checkout"
    element={<Checkout />}
  />

  <Route
    path="/orders"
    element={<Orders />}
  />

  <Route
    path="/profile"
    element={<Profile />}
  />

  {/* 404 PAGE */}
  <Route
    path="*"
    element={<NotFound />}
  />

</Routes>

      <Footer />
     </BrowserRouter>

  );
}

export default App