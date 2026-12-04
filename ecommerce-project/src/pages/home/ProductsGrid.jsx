import axios from 'axios';
import { Header } from '../../components/Header';
import './HomePage.css';
import { useEffect, useState } from 'react';
import { formatMoney } from '../../utils/money';
import { Product } from './Product.jsx';

export function ProductsGrid({ products, loadCart }) {


  return (

    <div className="products-grid">
      {products.map((product) => {
        return (
          <Product key={product.id} product={product} loadCart={loadCart} />
        );
      })}
    </div>
  );
}