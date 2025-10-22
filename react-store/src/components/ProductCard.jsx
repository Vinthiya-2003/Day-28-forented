import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { add } = useContext(CartContext);
  return (
    <div className="p-4 border rounded flex">
      {product.image && <img src={product.image} alt={product.name} style={{ width:100, height:100, objectFit:'cover' }} />}
      <div className="ml-4 flex-1">
        <Link to={`/product/${product.slug}`} className="text-lg font-semibold">{product.name}</Link>
        <div className="text-sm text-gray-600">₹{product.price}</div>
        <button onClick={() => add(product)} className="mt-2 px-3 py-1 bg-blue-600 text-white rounded">Add to cart</button>
      </div>
    </div>
  );
}
