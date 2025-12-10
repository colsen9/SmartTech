/*import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Layout from './components/Layout.jsx';
import Signin from './pages/Signin.jsx'; 
import Signup from './pages/Signup.jsx'; 

// Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';
// Import Bootstrap JS and Popper.js
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Products from './pages/Category/Products.jsx';
import Authors from './pages/Authors.jsx';
import AdminPage from './pages/AdminPage.jsx';
import Profile from './pages/Profile.jsx';


function App() {

  const [searchText, setSearchText] = useState('');
  const [showSearchResult, setShowSearchResult] = useState(false);

  const handleSearchClick = (e) => {
    e.preventDefault();
    setShowSearchResult(true);
  };

  return (
    <Router>
      <Header />
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Layout />} />
        <Route path="/products" element={<Products />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/authors" element={<Authors />} />
        <Route path="/adminpage" element={<AdminPage />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;*/

// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext"; // ✅ Import the AuthProvider

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Layout from "./components/Layout.jsx";
import Signin from "./pages/Signin.jsx"; 
import Signup from "./pages/Signup.jsx"; 
import Products from "./pages/Category/Products.jsx";
import Authors from "./pages/Authors.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import Profile from "./pages/Profile.jsx";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  return (
    <AuthProvider> {/* ✅ Wrap everything inside AuthProvider */}
      <Router>
        <Header />
        <ToastContainer />
        <Routes>
          <Route path="/" element={<Layout />} />
          <Route path="/products" element={<Products />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/authors" element={<Authors />} />
          <Route path="/adminpage" element={<AdminPage />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <Footer />
      </Router>
    </AuthProvider>
  );
}

export default App;
