import {useState, useEffect} from 'react';
import axios from 'axios';
import './app.css'
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/home/Checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';

export function App() {
  
  const [cart, setCart] = useState([]);
  useEffect(()=>{
  axios.get('/api/cart-items?expand=product')
     .then((response)=>{
     setCart(response.data);
    });
  },[]);
  return (
    <Routes>
      <Route index element={<HomePage cart={cart}/>}></Route>
      <Route path="checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
    </Routes>
   
  )
}

export default App;
