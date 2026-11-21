import {Routes, Route} from 'react-router';
import './app.css'
import { HomePage } from './pages/HomePage'

export function App() {

  return (
    <Routes>
      <Route index element={<HomePage />}></Route>
      <Route path="checkout" element={<div>test Checkout page</div>}/>
    </Routes>
   
  )
}

export default App;
