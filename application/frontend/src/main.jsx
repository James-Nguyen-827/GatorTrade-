/**
 * Main Application Entry Point
 * 
 * This file serves as the root entry point for the React application. It sets up:
 * - React DOM rendering
 * - Browser routing
 * - Global context providers (Auth, Categories, Products)
 * - Application routes and navigation structure
 * 
 * The application follows a provider pattern where global state is managed through
 * context providers that wrap the entire application.
 * 
 * @author Team 3
 * @version 1.0.0
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import { CategoriesProvider } from './contexts/CategoriesContext';
import { ProductsProvider } from "./contexts/ProductsContext.jsx";
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from "./components/ProtectedRoute";

import About from "./pages/About.jsx";
import Home from "./pages/Home.jsx";
import JoshuaProfile from "./pages/about/Joshua.jsx";
import JuanProfile from "./pages/about/Juan.jsx";
import TemuujinProfile from "./pages/about/Temuujin.jsx";
import JamesProfile  from "./pages/about/James.jsx";
import ManiyaProfile from "./pages/about/Maniya.jsx";

import ProductPage from "./pages/product/ProductPage.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";
import DashboardPost from "./pages/dashboard/DashboardPost.jsx";

import Login from "./pages/Login.jsx";
import SignUp from "./pages/SignUp.jsx";
import Navbar from "./components/navbar/navbar.jsx";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <AuthProvider>
      <CategoriesProvider>
        <ProductsProvider>
          <Navbar/>
          <div className="container">
            <Routes>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="about/joshua-garcia" element={<JoshuaProfile />} />
              <Route path="about/juan-mora" element={<JuanProfile />} />
              <Route path="about/temuujin-otgonbayar" element={<TemuujinProfile />} />
              <Route path="about/james-nguyen" element={<JamesProfile />} />
              <Route path="about/maniya-kohli" element={<ManiyaProfile />} />

              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />

              <Route path="dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } />
              <Route path="dashboard/post" element={
                <ProtectedRoute>
                  <DashboardPost />
                </ProtectedRoute>
              } />
            </Routes>  
          </div>
        </ProductsProvider>
      </CategoriesProvider>
    </AuthProvider>
  </BrowserRouter>
);