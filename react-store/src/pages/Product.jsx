import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api';
import { CartContext } from '../context/CartContext';

export default function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const { add } = useContext(CartContext);

  useEffect(() => {
    let mounted = true;
    api.get(`/products/${slug}/`).then(res => mounted && setProduct(res.data)).catch(console.error);
    return () => mounted = false;
  }, [slug]);

  if (!product) return <div>Loading...</div>;
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <div className="mt-4">{product.description}</div>
      <div className="mt-4">Price: ₹{product.price}</div>
      <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded" onClick={() => add(product)}>Add to cart</button>
    </div>
  );
}
