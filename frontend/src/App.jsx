import { Route, Routes, useLocation } from "react-router-dom";
import Registration from "./pages/Registration";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Nav from "./component/Nav";
import About from "./pages/About";
import Collections from "./pages/Collections";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import PlaceOrder from "./pages/PlaceOrder";
import Order from "./pages/Order";
import { ToastContainer } from "react-toastify";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <ToastContainer />
      <Nav />
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Registration />} />

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/collection" element={<Collections />} />

        <Route path="/Product" element={<Product />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/productdetail/:productId" element={<ProductDetail />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/placeorder" element={<PlaceOrder />} />

        <Route path="/order" element={<Order />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
