import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Services from "./components/Services";
import Login from "./components/Login";
import Register from "./components/Register";
import Order from "./components/Order";
import AddToCart from "./components/AddToCart";

import Veg from "./category/Veg";
import NonVeg from "./category/NonVeg";
import FastFood from "./category/FastFood";
import Drink from "./category/Drink";
import Chocolate from "./category/Chocolate";
import JunkFood from "./category/JunkFood";

import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/fastfood" element={<FastFood />} />
        <Route path="/drink" element={<Drink />} />
        <Route path="/chocolate" element={<Chocolate />} />
        <Route path="/junkfood" element={<JunkFood />} />

        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/order" element={<Order />} />
        <Route path="/addtocart" element={<AddToCart/>} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;