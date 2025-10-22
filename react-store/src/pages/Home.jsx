import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    let mounted = true;
    api.get('/products/', { params: q ? { q } : {} })
      .then(res => mounted && setProducts(res.data))
      .catch(console.error);
    return () => mounted = false;
  }, [q]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search..." className="p-2 border rounded mb-4 w-full"/>
      <div className="grid grid-cols-1 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
