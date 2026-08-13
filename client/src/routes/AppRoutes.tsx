import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeRoutes from "./HomeRoutes";
import UserDetailsRoutes from "./UserDetailsRoutes";
import UsersRoutes from "./UsersRoutes";
import ProductsRoutes from "./ProductsRoutes";
import ProductDetailsRoutes from "./ProductDetailsRoutes";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRoutes />} />
        <Route path="/users" element={<UsersRoutes />} />
        <Route path="/users/:id" element={<UserDetailsRoutes />} />
        <Route path="/products" element={<ProductsRoutes />} />
        <Route path="/products/:id" element={<ProductDetailsRoutes />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
