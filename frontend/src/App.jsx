import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MenuList from "./pages/buyer/MenuList";
import MyOrders from "./pages/buyer/MyOrders";
import Cart from "./components/Cart";
import Dashboard from "./pages/seller/Dashboard";
import SellerMenu from "./pages/seller/SellerMenu";
import AddMenu from "./pages/seller/AddMenu";
import EditMenu from "./pages/seller/EditMenu";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/menu"
          element={
            <ProtectedRoute role="buyer">
              <MenuList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute role="buyer">
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-orders"
          element={
            <ProtectedRoute role="buyer">
              <MyOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/seller/dashboard"
          element={
            <ProtectedRoute role="seller">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seller/menu"
          element={
            <ProtectedRoute role="seller">
              <SellerMenu />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seller/add-menu"
          element={
            <ProtectedRoute role="seller">
              <AddMenu />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seller/edit-menu/:id"
          element={
            <ProtectedRoute role="seller">
              <EditMenu />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<div className="p-4">404 - Not Found</div>} />
      </Routes>
    </div>
  );
}
