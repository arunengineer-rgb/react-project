import { Route, Routes } from 'react-router';
import './App.css'
import axios from 'axios';
import { useEffect, useState } from 'react';
import {HomePage} from './pages/home/Homepage';
import {CheckOut} from './pages/checkout/Checkout';
import {Orders} from './pages/orders/Orders';
import {Tracking} from './pages/tracking/Tracking';


function App() {

  const [cart, setCart] = useState([]);

  function fetchCart() {
    axios.get('/api/cart-items?expand=product')
      .then((response) => {
        setCart(response.data);
      });
  }

  useEffect(() => {
    fetchCart();
  }, [cart]);


  return (
    <>
      <Routes>
        <Route index element={<HomePage fetchCart={fetchCart} cart={cart}  />} />
        <Route path="/checkout/" element={<CheckOut fetchCart={fetchCart} cart={cart} />} />
        <Route path="/orders/" element={<Orders cart={cart} />} />
        <Route path="/tracking/" element={<Tracking cart={cart} />} />
      </Routes>
    </>
  )
}

export default App
