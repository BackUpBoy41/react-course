import {useState, useEffect} from 'react';
import axios from 'axios';
import './app.css'
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/home/Checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';

export function App() {
  
  const [cart, setCart] = useState([]);
   const loadCart = async () => {
      const response = await axios.get('/api/cart-items?expand=product');
      setCart(response.data);
    }
  useEffect(()=>{
    loadCart();
  },[]);
  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />}></Route>
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
    </Routes>
   
  )
}

export default App;
