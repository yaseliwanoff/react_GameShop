import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'sonner';

import Layout from "./components/layout/Layout";
import Login from "./pages/Public/Auth/Login/Login";
import SignUp from "./pages/Public/Auth/SignUp/SignUp";
import Home from "./pages/Public/Home/Home";
import ForgotPassword from './pages/Public/Auth/ForgotPassword/ForgotPassword';
import Catalog from "./pages/Public/Catalog/Catalog";
import Category from "./pages/Public/Category/Category";
import ProductDetails from "./pages/Public/Product/ProductDetails";
import About from "./pages/Public/Static/About/About";
import Contacts from "./pages/Public/Static/Contacts/Contacts";
import FAQ from './pages/Public/Static/FAQ/FAQ';
import OrderSuccess from './pages/Private/OrderSuccess/OrderSuccess';
import ChangePassword from "./pages/Private/UserAccount/ChangePassword/ChangePassword";
import Orders from "./pages/Private/UserAccount/Orders/Orders";
import Profile from "./pages/Private/UserAccount/Profile/Profile";
import CategoriesList from "./pages/Admin/Categories/CategoriesList";
import Dashboard from "./pages/Admin/Dashboard/Dashboard";
import OrdersList from './pages/Admin/Orders/OrdersList';
import ProductsEdit from "./pages/Admin/Products/Edit/ProductsEdit";
import Promocodes from "./pages/Admin/Promocodes/Promocodes";
import Users from './pages/Admin/Users/Users';

import ProtectedRole from "./routes/ProtectedRole";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          <Route path="/" element={<Layout />}>
            <Route path="/" index element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/category/:categoryId" element={<Category />} />
            <Route path="/product/:productId" element={<ProductDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/faq" element={<FAQ />} />

            <Route element={<ProtectedRole reqiuredRole="authorized" />}>
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="/change-password" element={<ChangePassword />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            <Route element={<ProtectedRole reqiuredRole="admin" />}>
              <Route path="/category-list" element={<CategoriesList />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/orders-list" element={<OrdersList />} />
              <Route path="/products-edit" element={<ProductsEdit />} />
              <Route path="/Promocodes" element={<Promocodes />} />
              <Route path="/Users" element={<Users />} />
            </Route>

            <Route path="*" element={<Navigate to={"/"} replace />} />
          </Route>
        </Routes>
      </BrowserRouter>

      <Toaster
        closeButton
        position="top-right"
        duration={5000}
        expand={false}
      />
    </div>
  )
}

export default App;
