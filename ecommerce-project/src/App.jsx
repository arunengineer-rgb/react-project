import { Route, Routes } from 'react-router';
import './App.css'
import axios from 'axios';
import { useEffect, useState } from 'react';
import {HomePage} from './pages/Homepage';
import {CheckOut} from './pages/Checkout';
import {Orders} from './pages/Orders';
import {Tracking} from './pages/Tracking';


function App() {

  const [cart, setCart] = useState([]);

  useEffect(() => {
        axios.get('/api/cart-items?expand=product')
            .then((response) => {
                setCart(response.data);
            });
    }, []);


  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart}  />} />
        <Route path="/checkout/" element={<CheckOut cart={cart} />} />
        <Route path="/orders/" element={<Orders cart={cart} />} />
        <Route path="/tracking/" element={<Tracking />} />
      </Routes>
    </>
  )
}

export default App
