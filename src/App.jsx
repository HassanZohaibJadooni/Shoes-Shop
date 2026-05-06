import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Signup from './components/Signup'
import Login from './components/Login'
import Cart from './components/Cart'
import { CartProvider } from './context/CartContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
import OrderSuccess from './components/OrderSuccess'
import MyOrders from './components/MyOrders'
import AdminOrders from './components/AdminOrders'
import Checkout from './components/Checkout'

function App() {
  return (
    <>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/dashboard' element={<Dashboard />}></Route>
            <Route path='' element={<Dashboard />}></Route>
            <Route path='/login' element={<Login />} />
            <Route path='/signup' element={<Signup />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/order-success' element={<OrderSuccess />} />
            <Route path='/my-orders' element={<MyOrders />} />
            <Route path='/admin/orders' element={<AdminOrders />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  )
}

export default App