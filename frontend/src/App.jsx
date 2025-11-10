import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

function App() {
  return (
    <div className="p-4">
      <nav className="flex justify-between items-center bg-blue-600 text-white px-6 py-3 rounded-lg">
        <h1 className="font-bold text-xl">E-Shop</h1>
        <div className="space-x-4">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;
