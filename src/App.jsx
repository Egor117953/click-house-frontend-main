import { Routes, Route } from 'react-router-dom';
import { useState } from "react";

import Header from './components/common/Header';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import AddProduct from './pages/AddProduct';
import AddCategory from './pages/AddCategory';
import Menu from './components/common/Menu';
import SideBar from './components/SideBar';
import SignSideBar from './components/SignSideBar';
import Catalog from './pages/Catalog';

export default function App() {
  const [open, setOpen] = useState(false);
  const [openSign, setOpenSign] = useState(false);

  return (
    <div>
      <div
        className={`fixed top-0 left-0 h-screen w-full  transition-20 duration-300 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={() => setOpen(false)}
      ></div>

      <SideBar open={open} onClose={() => setOpen(false)} />
      <SignSideBar openSign={openSign} onCloseSign={() => setOpenSign(false)} />

      <Header />
      <Menu onOpen={() => setOpen(true)} onOpenSign={() => setOpenSign(true)} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/addProduct" element={<AddProduct />} />
        <Route path="/addCategory" element={<AddCategory />} />
        <Route path="*" element={<div>404 - Страница не найдена</div>} />
      </Routes>
      <Footer />
    </div>
  );
}
